# AI Development Log — FAST Sessionals Sprint: Exam Rush

**Project:** FASTutor  
**Team:** SE-A Group 10  
**Developer:** Muhammad Ahmad  
**Roll Number:** 26i-3040 (`i263040`)  
**Task:** Page 18 — FAST Sessionals Sprint: Exam Rush (`pages/exam-rush.html`)  
**Status:** Completed & Verified  

---

## 1. Objective

Build the Exam Rush platform to provide FAST-NUCES students with high-urgency, late-night academic support (8:00 PM to 2:00 AM) prior to major sessionals and finals through on-call standby mentors, affordable group revision pods, live countdown urgency, and an accessible seat reservation modal.

---

## 2. Prompt / Requirements Summary

- **Navy Gradient Hero Banner & Countdown:**
  - Gold badge `"Live Exam Support"`, heading `"FAST Sessionals Sprint Active: Exam Rush"`, descriptive copy, and CTA buttons (`Join Group Session` and `Find Standby Tutors`).
  - Live countdown box counting down Days, Hours, Minutes, and Seconds to `data-target="2026-12-07T20:00:00+05:00"` without negative numbers.
- **Tabbed Interface & Universal Filter Suite:**
  - Tablist (`role="tablist"`): `"Last-Minute Slots"` (selected by default) and `"Group Revision Sessions"`.
  - Filter bar: Exam selector (`Sessional 1`, `Sessional 2`, `Final`), Course dropdown (`All courses`, `PF`, `DSA`, `Calculus II`, `OOP`), Mode chips (`Any mode`, `Online`, `In-person`), and Sort select (`Earliest first`, `Price: Low to High`, `Price: High to Low`).
  - Empty state: `"No matching sessions found."`
- **Tab 1: Last-Minute Standby Slots (4-Column Grid):**
  - Rendered from JS array:
    1. Ali R. (4.9, DSA, Tonight 8:00 PM, PKR 850/hr, Online)
    2. Sara K. (4.7, PF, Tonight 9:30 PM, PKR 750/hr, Online)
    3. Hamza M. (5.0, OOP, Tonight 11:00 PM, PKR 800/hr, In-person)
    4. Zara A. (4.8, Calculus II, Tonight 8:00 PM, PKR 800/hr, taken/disabled)
  - Interactive "Save" heart button toggles `localStorage` and shows toasts: `💙 SAVED! Tutor added to your FASTutor shortlist.` or `Removed from saved tutors.`
  - "Book Now" opens the seat reservation dialog.
- **Tab 2: Group Revision Sessions (3-Column Grid):**
  - Revision hubs (`DSA Final Revision`, `PF S1 Past Papers`, `Calculus II Last Night Q&A`) with host, time, seat reservation dots (5 dots, filled teal when taken), `"N/5 joined"` label, and `"Join Group"` buttons.
  - `"+ Request a Group"` button displays notification toast.
  - **Interactive Group Fee Splitter Tool:** User adjusts tutor hourly rate and group size (2 to 5); dynamically outputs per-student fee and total savings compared to 1-on-1 tutoring.
- **Seat Reservation Dialog Modal (`#st-booking-modal`):**
  - Form Fields: FAST Student Email, Topics to Revise textarea, and Promo Code input.
  - **Email Validation:** Rejects non-FAST emails with exact inline error:
    `❌ INVALID EMAIL — Please use your FAST email, e.g. i261234@isb.nu.edu.pk`
  - **Promo Validation:** Rejects unrecognized codes with exact inline error:
    `❌ INVALID CODE — Code not recognized. Try RUSH10 for 10% off!`
    Entering `RUSH10` applies a 10% discount in real time.
  - **Confirmation Popup:** White popup with solid 2px teal border showing:
    - `✓ SEAT RESERVED!`
    - Slot or group name, time, mode, base fee, promo adjustment (`Promo RUSH10 Applied (-10%)`), and final total.
    - Action buttons: `[ Stay on Exam Rush ]` and `[ View Dashboard → ]`.
  - Marks card booked/joined and automatically registers reservation in the Student Dashboard's upcoming sessions list.
- **Workflow Guide & Safety Guidelines:**
  - 3 numbered cards: 01 Pick a slot, 02 Confirm, 03 Revise live.
  - Amber-tinted Safety Tips card emphasizing public campus spots, tutor verification, honor code, and payment receipts.

---

## 3. Implementation Details

- **Files Created/Modified:**
  - `pages/exam-rush.html`
  - `css/student-tools.css` (Section 3: `.st-hero-rush`, `.st-countdown-box`, `.st-tab-btn`, `.st-slots-grid`, `.st-group-card`, `.st-fee-splitter`, `.st-confirmation-popup`)
  - `js/student-tools.js` (Module 3: `renderSlots()`, `renderGroups()`, `updateCountdown()`, `updateFeeSplitter()`, `openBookingDialog()`)
- **State Management:** `fastutor_bookings`, `fastutor_saved_tutors`, and `fastutor_upcoming_sessions`.

---

## 4. Testing Checklist

- [x] Live countdown decrements every second and never displays negative numbers.
- [x] Switching tabs toggles visible grids with proper ARIA accessibility attributes.
- [x] Group fee splitter calculates per-student share and savings in real time.
- [x] Non-FAST email format triggers the exact inline invalid email alert.
- [x] Incorrect promo code triggers the exact inline invalid code alert.
- [x] Entering `RUSH10` applies 10% discount and updates display in real time.
- [x] Successful booking renders white popup with teal border and required details.
- [x] Bookings update slot card to disabled "Booked" / group to "Joined" and appear on Dashboard.
- [x] Responsive layout collapses grids on mobile while maintaining 44px touch targets.
