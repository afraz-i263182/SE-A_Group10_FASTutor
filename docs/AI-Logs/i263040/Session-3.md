# AI Development Log — Practice & Mock Exams

**Project:** FASTutor  
**Team:** SE-A Group 10  
**Developer:** Muhammad Ahmad  
**Roll Number:** 26i-3040 (`i263040`)  
**Task:** Page 17 — Practice & Mock Exams (`pages/mock-exams.html`)  
**Status:** Completed & Verified  

---

## 1. Objective

Deliver a comprehensive mock exam testing and practice environment for FAST-NUCES students, featuring historical past papers, multi-criteria exam filtering, dynamic progress tracking, and a fully interactive 10-minute timed quiz simulator with topic analysis.

---

## 2. Prompt / Requirements Summary

- **Hero Section & Progress Card:**
  - Left: Eyebrow pill `"Practice & Mock Exams"`, heading `"Practice like it's the real paper."` with `"real paper."` in teal, descriptive subtitle, and navigation anchors (`#mock-list` and `#past-papers`).
  - Right: `"Your Progress"` summary card computing Attempts, Avg score, and Best score from `localStorage` (seeded with 8 attempts, 72% avg, 90% best), accompanied by an animated teal progress bar.
- **Filterable Mock Exams Catalog (`#mock-list`):**
  - Stored in a JavaScript array with 6 course exams:
    1. `PF: Quiz 1 Mock` (Easy, 15 q, 20 min) — teal badge
    2. `PF: Sessional 1 Mock` (Medium, 30 q, 60 min) — amber badge
    3. `DSA: Sessional 2 Mock` (Medium, 25 q, 60 min) — amber badge
    4. `Calculus II: Final Mock` (Hard, 40 q, 90 min) — light red badge
    5. `COAL: Quiz 2 Mock` (Easy, 15 q, 20 min) — teal badge
    6. `OOP: Final Mock` (Hard, 40 q, 90 min) — light red badge
  - Search input with live text filtering across titles and courses.
  - Course select (`All courses`, `PF`, `DSA`, `Calculus II`, `COAL`, `OOP`).
  - Exam type filter chips (`All`, `Quiz`, `Sessional 1`, `Sessional 2`, `Final`).
  - Sort select (`Default`, `Shortest first`, `Hardest first`).
  - Empty state: `"No mock exams match your filters."`
  - Action buttons: `"Start Exam"` (opens interactive modal) and `"Preview"` (shows informational toast).
  - Prototype note: `"Prototype note: every mock exam currently opens the same 5-question C++ sample."`
- **Past Papers Library & Recent Attempts (`#past-papers`):**
  - Responsive table (`overflow-x: auto`) listing university papers (`PF Sessional 1 2025`, `DSA Final 2025`, `Calculus II Sessional 2 2024`, `OOP Final 2024`) with download simulation buttons that trigger toasts.
  - Recent attempts feed displaying the student's latest test scores and fill bars.
- **Timed Mock Exam Dialog (`#st-exam-modal`):**
  - Accessible modal dialog (`role="dialog"`, `aria-modal="true"`).
  - 10:00 amber countdown timer that auto-submits when hitting `00:00`.
  - Question counter and progress tracker.
  - Fieldset with question legend, 4 radio options ($\ge 44\text{px}$ touch targets), and active teal highlight.
  - Interactive Question Palette: answered questions show a teal tint, flagged questions show amber, and the current question has a bold navy outline.
  - Navigation controls (`Previous`, `Flag/Unflag`, `Next`, and amber `Submit Exam`).
  - Unanswered confirmation check before submission.
  - Scoring Engine: Evaluates 5 core C++ questions (*Loops*, *Basics*, *Arrays*, *Operators*), calculates score and percentage, renders topic performance bars, displays tailored feedback ($\ge 80\%$ Great job!, $\ge 50\%$ Good effort, $< 50\%$ Keep practising), and saves the attempt to `localStorage` while updating progress cards in real time.

---

## 3. Implementation Details

- **Files Created/Modified:**
  - `pages/mock-exams.html`
  - `css/student-tools.css` (Section 2: `.st-progress-card`, `.st-filter-panel`, `.st-exam-card`, `.st-table`, `.st-quiz-wrap`, `.st-palette-grid`)
  - `js/student-tools.js` (Module 2: `renderProgress()`, `renderMockExams()`, `startExam()`, `submitExam()`, `renderPalette()`)
- **State Management:** `fastutor_mock_attempts` stores attempt logs and recalculates averages dynamically.

---

## 4. Testing Checklist

- [x] Initial progress card accurately computes seeded attempts (8, 72%, 90%).
- [x] Course dropdown, search query, category chips, and sort criteria filter exams in real time.
- [x] Past paper download buttons trigger informative toast messages.
- [x] Exam modal timer counts down from 10:00 and auto-submits at 00:00.
- [x] Question palette reflects current, answered, and flagged states accurately.
- [x] Score calculation computes correct answers and per-topic progress bars.
- [x] Submitting updates the progress card and recent attempts list immediately.
- [x] Layout verified at 1280px and 390px with zero horizontal scroll.
