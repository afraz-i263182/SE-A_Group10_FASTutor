# FASTutor

**Learn from the seniors who've been there.**

FASTutor is a verified peer-tutoring website for FAST-NUCES Islamabad. Juniors search for a senior who aced their exact course, book a one-on-one or group session in person or online, and join Exam Rush revision nights before sessionals and finals. Every tutor is checked through their Flex transcript and official NU email.

## Theme

Theme #30: Tutor finder (Education)

**Site angle:** FASTutor is a Flex-verified peer-tutoring service that helps FAST-NUCES students find, book and learn from high-scoring seniors.

**Group:** SE-A, Group 10

## Links

- Live Website: https://afraz-i263182.github.io/SE-A_Group10_FASTutor/
- GitHub Repository: https://github.com/afraz-i263182/SE-A_Group10_FASTutor
- Google Form: https://docs.google.com/forms/d/11a30mr6qwiqZlrpUwUvUQC1ntEYaNiOuUgX-O-jD9K0/edit

## Site Map

| Page | File | Member |
|------|------|--------|
| Home | `index.html` | Afraz Hassan (26I-3182) |
| About & How it Works | `pages/about.html` | Afraz Hassan (26I-3182) |
| Help Center | `pages/help-center.html` | Afraz Hassan (26I-3182) |
| Study Tips | `pages/study-tips.html` | Kashan Shah (26I-3027) |
| Terms & Policies (Terms of Service, Privacy Policy, Student Guidelines) | `pages/terms.html` | Kashan Shah (26I-3027) |
| 404 Not Found | `pages/404.html` | Kashan Shah (26I-3027) |
| Login & Sign Up | `pages/auth.html` | Amna Arhsad (26I-3032) |
| Book a Session | `pages/book-session.html` | Amna Arshad (26I-3032) |
| Ask a Question (Q&A Board) | `pages/ask-question.html` | Amna Arshad (26I-3032) |
| Become a tutor | `pages/become_tutor.html` |Sana Muneer (26I-3284) |
| Find tutor | `pages/find-tutor.html` | Sana Muneer (26I-3284) |
| Tutor profile | `pages/tutor-profile.html` | Sana Muneer (26I-3284) |
| Tutor Dashboard | `pages/tutor-dashboard.html` | Muhammad Ahmad Fawad (26I-3266) |
| Study Resources & Library | `pages/study-resources.html` | Muhammad Ahmad Fawad (26I-3266) |
| Group Sessions & Workshops | `pages/group-sessions.html` | Muhammad Ahmad Fawad (26I-3266) |
rest to do


The header, navigation bar and footer are shared by every page (`css/style.css` and `js/script.js`).

## Feature Table

| Feature | Category | Page | Member |
|---------|----------|------|--------|
| Live course search with clear button and popular-course tags | Data & Display | Home | Afraz Hassan |
| Campus filter pills with active-filter banner, "no tutors found" message and reset | Data & Display | Home | Afraz Hassan |
| Department course cards that filter tutors on click or Enter/Space | Interaction | Home | Afraz Hassan |
| "How FASTutor works" student / senior-tutor toggle | Interaction | Home | Afraz Hassan |
| FAQ accordion (one answer open at a time) | Interaction | Home | Afraz Hassan |
| 3-step booking wizard (slot, mode, payment, NU email check, confirmation summary) | Forms & Input | Home | Afraz Hassan |
| Tutor application form with validation (name, NU email, CGPA 3.20 to 4.00, A/A- courses) | Forms & Input | Home | Afraz Hassan |
| Log in / Get Started form with email and password validation | Forms & Input | Home | Afraz Hassan |
| Modals with focus return, Esc and backdrop close, plus `?modal=` deep links from other pages | Responsive & Accessible | Home | Afraz Hassan |
| Sticky header, mobile hamburger menu (Esc closes) and active-link marking | Responsive & Accessible | All pages | Afraz Hassan |
| Student / senior-tutor tabs with 3-step route (keyboard arrows, `#tab-tutors` deep link) | Interaction | About & How it Works | Afraz Hassan |
| 1-on-1 Coaching / Group Sessions tabs with price card | Interaction | About & How it Works | Afraz Hassan |
| Tutor verification checklist whose ticks draw in on scroll (respects reduced motion) | Responsive & Accessible | About & How it Works | Afraz Hassan |
| Help search across FAQs and safety topics with result count, "no results" state and Esc to clear | Data & Display | Help Center | Afraz Hassan |
| FAQ category tabs (General, Groups, Exam Rush) with keyboard navigation and deep links | Interaction | Help Center | Afraz Hassan |
| Contact form with per-field validation and success message | Forms & Input | Help Center | Afraz Hassan |
| Study-tips category filter and article search with empty state | Data & Display | Study Tips | Kashan Shah |
| Article reader modal rendered from a JavaScript data object | Data & Display | Study Tips | Kashan Shah |
| Newsletter sign-up form with validation | Forms & Input | Study Tips | Kashan Shah |
| Terms / Privacy / Student Guidelines tabs with keyboard navigation and `?tab=` deep links | Interaction | Terms & Policies | Kashan Shah |
| Custom 404 page with "Back to FASTutor" and "Go back" actions | Interaction | 404 Not Found | Kashan Shah |
| Login and Sign Up tab switcher with URL parameter (`?mode=`) support | Interaction | Login & Sign Up | Amna Arshad|
| Real-time client-side form validation (FAST email check, password strength, confirm-password match) and error messages | Forms & Input | Login & Sign Up | Amna Arshad |
| Password visibility toggle (show/hide) and Student / Tutor role selector | Interaction | Login & Sign Up | Amna Arshad|
| Persistent authenticated user session saved in `localStorage` with redirect feedback | Data & Display | Login & Sign Up | Amna Arshad |
| Tutor directory search by name, course code, or topic with live result count and empty state | Data & Display | Book a Session | Amna Arshad |
| Subject category filter pills and session format (1-on-1 / Online / Campus) filtering | Interaction | Book a Session | Amna Arshad |
| Dynamic session fee calculator based on selected tutor hourly rate and session duration | Data & Display | Book a Session | Amna Arshad|
| Booking form with date/time slot selection, input validation, and instant booking confirmation summary | Forms & Input | Book a Session | Amna Arshad |
| Saved session bookings persisted in `localStorage` and rendered in an upcoming sessions list | Data & Display | Book a Session | Amna Arshad |
| Post-a-question composer form with course tag selector, title/body validation, and live board insertion | Forms & Input | Ask a Question | Amna Arshad |
| Course tag filter pills, keyword search bar, and sort toggle (Newest / Most Upvoted) | Interaction | Ask a Question | Amna Arshad |
| Interactive upvote counter toggle and inline reply thread drawer per question | Interaction | Ask a Question | Amna Arshad |
| Full Q&A board state (questions, replies, and vote counts) persisted across reloads via `localStorage` | Data & Display | Ask a Question | Amna Arshad |
| Mobile-first responsive layouts with keyboard-accessible focus states across all three pages | Responsive & Accessible | Login & Sign Up, Book a Session, Ask a Question | Amna Arshad |
| Tutor application form with personal, contact, academic and teaching details | Forms & Input | Become a Tutor | Sana Muneer |
| Subject, qualification, experience and teaching grades dropdowns | Forms & Input | Become a Tutor | Sana Muneer |
| Academic proof document upload and hourly rate input | Forms & Input | Become a Tutor | Sana Muneer |
| Tutor application form validation | Interaction | Become a Tutor | Sana Muneer |
| Tutor search bar for finding suitable tutors | Data & Display | Find Tutor | Sana Muneer |
| Tutor filtering panel with multiple filter options | Interaction | Find Tutor | Sana Muneer |
| Tutor profile cards displaying tutor information | Data & Display | Find Tutor | Sana Muneer |
| Search and filter-based tutor discovery | Interaction | Find Tutor | Sana Muneer |
| Detailed tutor profile displaying personal and academic information | Data & Display | Tutor Profile | Sana Muneer |
| Tutor profile card with organized information sections | Data & Display | Tutor Profile | Sana Muneer |
| Breadcrumb navigation for returning to tutor listings | Navigation | Tutor Profile | Sana Muneer |
| Responsive layouts for tutor browsing and profile pages | Responsive & Accessible | Find Tutor, Tutor Profile | Sana Muneer |
| New session requests with Accept / Decline buttons and a live request counter | Interaction | Tutor Dashboard | Muhammad Ahmad Fawad
| Decline confirmation popup with an optional reason | Forms & Input | Tutor Dashboard | Muhammad Ahmad Fawad
| Profile completion bar that updates from a "Complete profile" checklist popup | Interaction | Tutor Dashboard | Muhammad Ahmad Fawad
| Weekly availability editor with an "Unsaved changes" hint and Save button | Forms & Input | Tutor Dashboard | Muhammad Ahmad Fawad
| Today's schedule with an upcoming sessions summary | Data & Display | Tutor Dashboard | Muhammad Ahmad Fawad
| Earnings summary cards and payout history | Data & Display | Tutor Dashboard | Muhammad Ahmad Fawad
| Reviews list with a rating badge and "See all reviews" expander | Data & Display | Tutor Dashboard | Muhammad Ahmad Fawad
| Sidebar navigation that jumps to each dashboard section and marks the active one | Navigation | Tutor Dashboard | Muhammad Ahmad Fawad
| Mobile menu and keyboard-accessible popups (Esc closes) | Responsive & Accessible | Tutor Dashboard | Muhammad Ahmad Fawad
| Resource search with course, topic and type filters | Data & Display | Study Resources & Library | Muhammad Ahmad Fawad
| Resource cards with uploader name, rating and file type | Data & Display | Study Resources & Library | Muhammad Ahmad Fawad
| Preview popup and download button for each resource | interaction | Study Resources & Library | Muhammad Ahmad Fawad
| Tutor upload form with validation | Forms & Input | Study Resources & Library | Muhammad Ahmad Fawad
| Report form for inappropriate content | Forms & Input | Study Resources & Library | Muhammad Ahmad Fawad
| Session search, sort and filters (course, type, mode, max price) | Data & Display | Group Sessions & Workshops | Muhammad Ahmad Fawad
| Seat-count progress bar with Join session, and waitlist when full | Interaction | Group Sessions & Workshops | Muhammad Ahmad Fawad
| Session details popup with attendees | Interaction | Group Sessions & Workshops | Muhammad Ahmad Fawad
| "Host a session" form for tutors | Forms & Input | Group Sessions & Workshops | Muhammad Ahmad Fawad
| [TODO: features of the remaining members] | | | |

## Contribution Table

| Name | Roll No | Pages Built | Features Built |
|------|---------|-------------|----------------|
| Afraz Hassan | 26I-3182 | Home, About & How it Works, Help Center | Course search and campus filters, course-card filtering, role toggle, FAQ accordion, booking wizard, tutor application form, log in form, accessible modals and mobile menu, About tabs and verification checklist, Help Center search, FAQ tabs and contact form |
| Kashan Shah | 26I-3027 | Study Tips, Terms & Policies, 404 Not Found | Article filter and search, article reader modal, newsletter form, policy tabs with deep links, custom 404 page |
| Amna Arshad | 26I-3032 | Login & Sign Up, Book a Session, Ask a Question | Login/Sign Up tab switcher with `?mode=` URL support, real-time client-side form validation, password visibility toggle, Student/Tutor role selector, `localStorage` user session persistence, tutor directory search and subject/format filters, dynamic session fee calculator, booking slot form with confirmation summary and saved bookings list, interactive Q&A composer form, course tag filters, keyword search, Newest/Most Upvoted sort toggle, upvote counter toggle, inline reply threads, and `localStorage` Q&A board persistence |
| Muhammad Ahmad | 26I-3040 | Student Dashboard, Practice & Mock Exam, Exam Rush | Dashboard, mock exams functionality, and exam specific features |
| Muhammad Ahmad Fawad | 26I-3266 | Tutor Dashboard, Study Resources & Library, Group Sessions & Workshop | Dashboard for students with different features, resources and group session features |
| Sana Muneer | 26I-3284 | Become a Tutor, Find Tutors, and Tutor Profiles | Dashboard for students with different features, resources and group session features |
| Muhammad Ahmad Fawad | 26I-3266 | Tutor Dashboard, Study Resources & Library, Group Sessions & Workshops | Session request accept/decline with reason, profile completion tracker, availability editor, earnings and payout history, reviews, resource browsing with course/topic/type filters, preview, upload and report forms, group session filters and seat tracking, join/waitlist and host-a-session form |


## Built With

- HTML5 with semantic elements (`header`, `nav`, `main`, `section`, `footer`)
- CSS3 with a shared design system (CSS variables, Flexbox, Grid) and a stylesheet per page
- Vanilla JavaScript (no frameworks or libraries)
- Google Fonts (Plus Jakarta Sans, Inter) and Material Symbols icons
- Git and GitHub, one branch per member (named with the roll number), merged through pull requests

## Repository Structure

```
SE-A_Group10_FASTutor/
├── index.html              Home page
├── pages/                  About, Help Center, Study Tips, Terms, 404
├── css/                    style.css (shared) plus one stylesheet per page
├── js/                     script.js (shared) plus one script per page
├── docs/
│   ├── Prototype_and_Feedback_Report.pdf
│   ├── prototype-photos/
│   ├── feedback-photos/
│   └── ai-logs/<roll-number>/
└── README.md
```

## Run Locally

No build step is needed. Download or clone the repository and open `index.html` in a browser.

```
git clone https://github.com/afraz-i263182/SE-A_Group10_FASTutor.git
```

## Design Notes

- **Theme:** "Academic Executive" palette: Oxford navy, jade for trust and verification, honey gold for calls to action.
- **Responsive:** every page is designed for desktop and mobile widths.
- **Consistency:** all pages share one header, footer, colour palette, button set and FAQ/form components.
