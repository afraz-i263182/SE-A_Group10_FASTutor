# FASTutor — Student Tools Implementation & Feature Architecture

**Student Name:** Muhammad Ahmad  
**Roll Number:** 26i-3040 (`i263040`)  
**Course:** Software Engineering (CS3001) / IICT  
**Section / Group:** SE-A / Group 10  
**Project:** FASTutor — FAST-NUCES Peer Mentorship & Exam Preparation Platform  
**Branch:** `i263040`  
**Tooling:** Antigravity CLI  

---

## 1. Executive Summary & Assigned Deliverables

As part of Group 10 for the FASTutor peer-tutoring project, this module encompasses the design, implementation, state persistence, responsive styling, and accessible user experience for the **Student Tools Ecosystem**:

1. **Student Dashboard (`pages/dashboard.html`)** — Page 9
2. **Practice & Mock Exams (`pages/mock-exams.html`)** — Page 17
3. **FAST Sessionals Sprint: Exam Rush (`pages/exam-rush.html`)** — Page 18
4. **Modular Stylesheet (`css/student-tools.css`)** — 100% scoped with `.st-` prefix
5. **Interactive Script (`js/student-tools.js`)** — Vanilla ES6+ JavaScript organized in modular IIFEs
6. **Navigation Integration (`index.html`)** — Updated desktop and mobile drawer links without mutating teammates' code

---

## 2. Six Core Feature Categories Implementation Details

### (1) Data and Display
- **Dynamic Render Collections:**
  - **Upcoming Sessions:** Rendered dynamically from a JavaScript collection and synced with new Exam Rush bookings. Displays course code, mentor details, mode (Online/In-person), timestamp, status badge (teal `Confirmed`, amber `Pending`), and contextual action buttons (`Join`, `Reschedule`, `Cancel`).
  - **Completed Sessions Rating:** Two post-session review cards (`COAL` and `OOP`) with 5-star rating selectors and optional review textareas.
  - **Saved Tutors Shortlist:** Grid of bookmarked seniors (`Ali R.`, `Sara K.`, `Hamza M.`) with initials avatar, star rating, course tags, and hourly rates.
  - **Mock Exams Catalog:** 6 structured exams (`PF Quiz 1`, `PF Sessional 1`, `DSA Sessional 2`, `Calculus II Final`, `COAL Quiz 2`, `OOP Final`) with question counts, durations, and difficulty badges.
  - **Standby Tutors & Revision Hubs:** Standby slot cards with seat reservation statuses and group revision pods with real-time seat reservation indicators (5 seat dots).
- **Graceful Empty States:**
  - Cancelling all sessions reveals: `"No upcoming sessions. Find a tutor to book one."` with an action button to browse mentors.
  - Removing all bookmarked mentors reveals: `"No saved tutors yet. Tap the heart on a tutor profile to save one."`
  - Empty search/filter matches reveal: `"No mock exams match your filters."` and `"No matching sessions found."`
- **Identity Pill Navigation:**
  - The Dashboard replaces the generic "Log in" and "Get Started" buttons with a student user pill (`.st-user-pill`) featuring a teal `"ST"` avatar and `"Hi, Student"`.

---

### (2) Filtering, Search and Sorting
- **Mock Exams Multi-Criterion Filtering (`pages/mock-exams.html`):**
  - **Live Search Input (`#mock-search`):** Filters cards dynamically across course titles and descriptions.
  - **Course Dropdown (`#mock-course-filter`):** Filters by course (`All courses`, `PF (CS1002)`, `DSA`, `Calculus II`, `COAL`, `OOP`).
  - **Exam Category Chips:** Filter chips for `All`, `Quiz`, `Sessional 1`, `Sessional 2`, and `Final` with active teal highlighting.
  - **Sort Select (`#mock-sort`):** Orders exams by `Default`, `Shortest first`, and `Hardest first`.
- **Exam Rush Dual-Tab Filtering (`pages/exam-rush.html`):**
  - **Tab Switching (`role="tablist"`):** Toggles between `Last-Minute Slots` and `Group Revision Sessions` with proper `aria-selected` and `hidden` attribute handling.
  - **Universal Filter Bar:** Exam dropdown (`Sessional 1`, `Sessional 2`, `Final`), course selector, mode chips (`Any mode`, `Online`, `In-person`), and sort selector (`Earliest first`, `Price: Low to High`, `Price: High to Low`) seamlessly filtering both tabs.

---

### (3) Forms and Validation (Exact UI Messages Implemented)
All error messages and validation behaviors match project specifications word-for-word:
1. **Missing Rating Alert Modal:**
   - Trigger: Clicking "Submit Rating" without choosing a star.
   - Exact Copy: `⚠️ HOLD UP! Please choose a star rating (1–5) before submitting.`
   - Dismissal: Accessible `[ Okay, Got It ]` button and `Escape` key handler.
2. **FAST University Email Validation:**
   - Regular Expression: `^[a-zA-Z0-9._%+-]+@([a-zA-Z0-9.-]+\.)?nu\.edu\.pk$`
   - Trigger: Blank input or non-FAST email address.
   - Exact Inline Error: `❌ INVALID EMAIL — Please use your FAST email, e.g. i261234@isb.nu.edu.pk`
3. **Promo Code Engine:**
   - Trigger: Invalid or unverified promo code submission.
   - Exact Inline Error: `❌ INVALID CODE — Code not recognized. Try RUSH10 for 10% off!`
   - Valid Code (`RUSH10`): Applies 10% discount to total and updates summary dynamically.
4. **Booking Confirmation Popup:**
   - Display: White popup with solid 2px teal border.
   - Contents:
     - `✓ SEAT RESERVED!`
     - Session or group name
     - Date, time, and session mode
     - Base fee
     - `Promo RUSH10 Applied (-10%)` (rendered only when applied)
     - Final calculated total
     - Action buttons: `[ Stay on Exam Rush ]` and `[ View Dashboard → ]`
5. **Toast Notifications:**
   - Bookmark save: `💙 SAVED! Tutor added to your FASTutor shortlist.`
   - Bookmark removal: `Removed from saved tutors.`
   - Rating submission: `✓ THANK YOU! Your rating was submitted.`
   - Timing: Rendered inside `role="status"` live region for 2.6 seconds.

---

### (4) Logic and Calculation
- **Group Fee Splitter Tool:**
  - Calculates per-student cost and individual savings versus private 1-on-1 tutoring in real time:
    $$\text{Per-Student Fee} = \left\lceil \frac{\text{Tutor Hourly Rate}}{\text{Group Size}} \right\rceil$$
    $$\text{Individual Savings} = \text{Tutor Hourly Rate} - \text{Per-Student Fee}$$
- **Mock Exam Scoring Engine:**
  - Evaluates answers across 5 C++ concept questions (*Loops*, *Basics*, *Arrays*, *Operators*).
  - Calculates percentage score: $\text{Percentage} = \frac{\text{Correct}}{5} \times 100\%$.
  - Generates topic-specific progress bars.
  - Performance feedback tiers:
    - $\ge 80\%$: `"Great job!"`
    - $\ge 50\%$: `"Good effort. Review the weak topics."`
    - $< 50\%$: `"Keep practising. A tutor can help."`
- **Exam Countdown Timer:**
  - Ticks down Days, Hours, Minutes, and Seconds to `2026-12-07T20:00:00+05:00` using `Math.max(0, target - now)` to prevent negative values.

---

### (5) State and Persistence with `localStorage`
- **Namespaced Keys:**
  - `fastutor_upcoming_sessions`: Booked sessions array.
  - `fastutor_saved_tutors`: Shortlisted tutors synchronized between Exam Rush hearts and Dashboard cards.
  - `fastutor_ratings`: Object tracking submitted ratings and reviews; persists post-submission card state across page reloads.
  - `fastutor_mock_attempts`: Array of past exam results, seeded with baseline data (8 attempts, 72% avg, 90% best) and dynamically updated.
  - `fastutor_bookings`: Reservation records created on Exam Rush that propagate into the Dashboard's upcoming sessions list.
- **Defensive Storage Wrapper:**
  - All read/write operations pass through `Storage.get()` and `Storage.set()` wrapped in `try/catch` blocks to gracefully handle quota limits or private browsing mode restrictions.
- **Demo Data Reset:**
  - Dedicated `"Reset demo data"` trigger clears localStorage keys and restores default sample records.

---

### (6) Responsiveness and Accessibility
- **CSS Architecture (`css/student-tools.css`):**
  - **100% Scoped:** Every newly created class uses the `.st-` prefix.
  - **Design System Consistency:** Utilizes `--color-primary` (`#0f172a`), `--color-secondary` (`#0d9488`), `--color-tertiary` (`#d97706`), `--color-surface` (`#f8fafc`), and official fonts (`Plus Jakarta Sans` for headings, `Inter` for body).
  - **Breakpoints:**
    - $\le 1000\text{px}$: 3- and 4-column grids collapse to 2 columns.
    - $\le 760\text{px}$: Grid columns collapse to 1 column; **Hero Stat Cards strictly preserve their $2\times 2$ grid**.
    - Tested for zero horizontal overflow at $390\text{px}$ mobile viewport width.
- **Accessibility Standards:**
  - Semantic HTML5 structure (`<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<fieldset>`, `<legend>`, `<footer>`).
  - Minimum touch targets of $\ge 44\text{px}$ on all buttons, chips, radio labels, and star rating controls.
  - Visible `:focus-visible` outlines on all interactive elements.
  - Modals implement `role="dialog"`, `aria-modal="true"`, `aria-labelledby`, focus trapping, and close on backdrop click, close button, or `Escape` key.
  - Screen reader helper text provided via `.visually-hidden`.

---

## 3. Modular Code Reference & Viva Cheatsheet

| Function Name | Location | Purpose & Viva Explanation |
|---|---|---|
| `Storage.get() / set()` | `js/student-tools.js` | Safe JSON reader/writer with try/catch fallback for private browsing. |
| `showToast()` | `js/student-tools.js` | Creates and animates status toast at bottom-center; auto-removes after 2.6s. |
| `Dialog.open() / close()` | `js/student-tools.js` | Accessible modal controller; manages body scroll lock, focus, and Escape key. |
| `renderSessions()` | `js/student-tools.js` | Reads `fastutor_upcoming_sessions`, generates session cards, and toggles empty state. |
| `initRatings()` | `js/student-tools.js` | Wires up star clicks and review submissions; shows missing-rating alert if 0 stars. |
| `renderSavedTutors()` | `js/student-tools.js` | Populates tutor shortlist; handles bookmark removal and localStorage synchronization. |
| `renderMockExams()` | `js/student-tools.js` | Filters mock exams by query, course, chip, and sort criteria; renders exam cards. |
| `startExam() / submitExam()` | `js/student-tools.js` | Manages 10:00 quiz timer, renders questions, calculates score breakdown, updates progress card. |
| `applyFilters()` | `js/student-tools.js` | Dual-tab filter engine for Exam Rush standby slots and group revision pods. |
| `updateFeeSplitter()` | `js/student-tools.js` | Computes per-student cost and savings in real time based on tutor rate and group size. |
| `openBookingDialog()` | `js/student-tools.js` | Prepares seat reservation modal, resets validation errors, and updates dynamic pricing. |
| `updateCountdown()` | `js/student-tools.js` | Decrements countdown tiles to `2026-12-07T20:00:00+05:00` without negative numbers. |
