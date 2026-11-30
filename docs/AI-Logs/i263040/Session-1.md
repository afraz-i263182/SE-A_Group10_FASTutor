# AI Development Log — Student Dashboard

**Project:** FASTutor  
**Team:** SE-A Group 10  
**Developer:** Muhammad Ahmad  
**Roll Number:** 26i-3040 (`i263040`)  
**Task:** Page 9 — Student Dashboard (`pages/dashboard.html`)  
**Status:** Completed & Verified  

---

## 1. Objective

Develop a clean, academic, and interactive Student Dashboard that provides FAST-NUCES students with a centralized hub for managing upcoming tutoring sessions, rating completed sessions, bookmarking favourite senior mentors, and viewing quick academic progress metrics.

---

## 2. Prompt / Requirements Summary

- **Header Customization:** Replace standard "Log in" and "Get Started" buttons with a student user pill (`.st-user-pill`) featuring a teal `"ST"` initials avatar and `"Hi, Student"` linking to `./dashboard.html`.
- **Hero Section (2-Column Layout):**
  - Left: Eyebrow pill `"Student Dashboard"`, heading `"Welcome back, Student"` with `"Student"` accented in teal, explanatory subtitle, and quick action buttons (`Find a Tutor` and `Join Exam Rush`).
  - Right: $2\times 2$ grid of stat cards: Upcoming Sessions (`#stat-upcoming`), Completed Sessions (12), Saved Tutors (`#stat-saved`), and Hours Learned (`#stat-hours`). Stats are computed dynamically from data and `localStorage`.
- **Upcoming Sessions List:**
  - Displays booked sessions (`Calculus II`, `PF CS1002`, `DSA Revision Group`) with course tags, senior mentor, time, mode, status pills (teal Confirmed, amber Pending), and action buttons (`Join`, `Reschedule`, `Cancel`).
  - Cancelling prompts confirmation, removes the row, updates the stat counter, and displays an empty state if all sessions are removed: `"No upcoming sessions. Find a tutor to book one."`
  - Bookings made on Exam Rush propagate here dynamically.
- **Rate Completed Sessions (Alternate Light Band):**
  - Review cards for `COAL` and `OOP`.
  - 5 interactive star rating buttons with min 44px touch targets.
  - Optional review textarea and "Submit Rating" button.
  - Missing Rating Validation: Clicking "Submit Rating" with 0 stars displays an amber modal: `⚠️ HOLD UP! Please choose a star rating (1–5) before submitting.` with button `[ Okay, Got It ]`.
  - Valid submission replaces form with filled stars, message `"Thank you! Your rating helps other students."`, toast `✓ THANK YOU! Your rating was submitted.`, and persists on reload.
- **Saved Tutors Shortlist:**
  - Cards for bookmarked seniors (`Ali R.`, `Sara K.`, `Hamza M.`) with avatars, ratings, hourly rates, and "Book" / "Remove" buttons.
  - Removing updates storage and displays `"Removed from saved tutors."` Empty state: `"No saved tutors yet. Tap the heart on a tutor profile to save one."`
  - `"Reset demo data"` button to restore initial records.
- **Sprint Promo Banner:**
  - Navy gradient banner with gold `"Live Exam Support"` badge, heading `"Sessionals Sprint Active"`, `"Open Exam Rush"` button, and `"Try a Mock Exam"` glass button.

---

## 3. Implementation Details

- **Files Created/Modified:**
  - `pages/dashboard.html`
  - `css/student-tools.css` (Section 1: `.st-hero`, `.st-stat-grid`, `.st-session-row`, `.st-rate-card`, `.st-tutor-card`, `.st-banner-rush`)
  - `js/student-tools.js` (Module 1: `renderSessions()`, `initRatings()`, `renderSavedTutors()`, `updateStats()`)
- **Strict Namespacing:** Every CSS selector starts with `.st-` to ensure zero collisions with teammates' styles.
- **State Management:** Uses `fastutor_upcoming_sessions`, `fastutor_saved_tutors`, `fastutor_ratings`, and `fastutor_bookings` in `localStorage`.

---

## 4. Testing Checklist

- [x] Identity pill renders "Hi, Student" with teal avatar.
- [x] Stat grid displays dynamic numbers and strictly preserves $2\times 2$ grid on mobile.
- [x] Cancel session asks `confirm()`, updates stat counter, and renders empty state.
- [x] Submitting review with 0 stars triggers the amber Missing Rating Alert modal.
- [x] Rating submission updates card to verified state and persists across reloads.
- [x] Saved tutor removal triggers toast and updates stat counter.
- [x] Reset demo data restores all baseline records.
- [x] Mobile drawer functions smoothly without console errors.
