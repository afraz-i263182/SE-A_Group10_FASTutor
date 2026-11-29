(function () {
    'use strict';

    const STORAGE_KEY = 'fastutor_qa_questions_v1';
    const VOTED_KEY = 'fastutor_qa_voted_v1';

    const DEFAULT_QUESTIONS = [
        {
            id: 'q-101',
            title: 'Why does my C++ doubly linked list segfault when deleting the tail node?',
            course: 'Data Structures',
            category: 'Debugging / Error',
            details:
                'I am implementing deleteTail() for Lab 04. When the list has only 1 node left, setting tail->prev->next = nullptr crashes with a segmentation fault. How should I handle the single-node edge case cleanly?',
            code: 'void deleteTail() {\n  Node* temp = tail;\n  tail = tail->prev;\n  tail->next = nullptr; // Crashes here when size == 1\n  delete temp;\n}',
            author: 'Bilal Tariq (24I-0814)',
            tags: ['linked-list', 'pointers', 'segfault'],
            upvotes: 14,
            createdAt: '2 hours ago',
            replies: [
                {
                    id: 'r-201',
                    author: 'Hamza Khalid (22I-1042)',
                    isMentor: true,
                    text: 'When size == 1, tail->prev is nullptr, so dereferencing tail->prev->next causes the segfault. Check `if (head == tail)` first: delete head, set both `head = nullptr` and `tail = nullptr`, and return.',
                    createdAt: '1 hour ago'
                }
            ]
        },
        {
            id: 'q-102',
            title: 'Difference between 3NF and BCNF with a quick exam-style example?',
            course: 'Database Systems',
            category: 'Exam / Quiz Prep',
            details:
                'In Sessional-II past papers, several normalization questions ask whether a relation is in 3NF but not BCNF. What is the fastest rule of thumb to check during a timed quiz?',
            code: '',
            author: 'Zainab Amir (23I-2590)',
            tags: ['normalization', 'bcnf', 'sessional-prep'],
            upvotes: 19,
            createdAt: '5 hours ago',
            replies: [
                {
                    id: 'r-202',
                    author: 'Sara Naveed (21I-0419)',
                    isMentor: true,
                    text: 'For every functional dependency X -> Y: BCNF strictly requires X to be a superkey. 3NF allows X not to be a superkey ONLY if Y is a prime attribute (part of some candidate key). Check candidate keys first!',
                    createdAt: '4 hours ago'
                }
            ]
        },
        {
            id: 'q-103',
            title: 'How to avoid dangling pointers when returning a dynamic array from a function in PF?',
            course: 'PF',
            category: 'Concept Clarification',
            details:
                'Our instructor mentioned not returning the address of a local stack array. If we allocate with `new int[n]` inside a helper function, who is responsible for calling `delete[]`?',
            code: '',
            author: 'Usman Ali (25I-3011)',
            tags: ['dynamic-memory', 'arrays', 'c++'],
            upvotes: 8,
            createdAt: 'Yesterday',
            replies: []
        }
    ];

    // State
    let questions = loadQuestions();
    let votedIds = loadVotedIds();
    let searchQuery = '';
    let selectedCourse = 'all';
    let selectedStatus = 'all';
    let openReplyBoxes = new Set(['q-101']);

    // DOM References
    const feedList = document.getElementById('qa-feed-list');
    const emptyState = document.getElementById('empty-qa-state');
    const countBadge = document.getElementById('qa-count-badge');
    const searchInput = document.getElementById('qa-search');
    const courseFilter = document.getElementById('qa-course-filter');
    const statusPills = document.querySelectorAll('[data-status-pill]');
    const resetFiltersBtn = document.getElementById('reset-qa-filters-btn');

    const askForm = document.getElementById('ask-question-form');
    const formBanner = document.getElementById('qa-form-banner');
    const formBannerText = document.getElementById('qa-form-banner-text');

    const modalBackdrop = document.getElementById('qa-modal-backdrop');
    const modalCloseX = document.getElementById('qa-modal-close-x');
    const modalDoneBtn = document.getElementById('qa-modal-done-btn');
    const confirmHeading = document.getElementById('qa-confirm-heading');

    function loadQuestions() {
        try {
            const raw = localStorage.getItem(STORAGE_KEY);
            if (raw) {
                const parsed = JSON.parse(raw);
                if (Array.isArray(parsed) && parsed.length > 0) return parsed;
            }
        } catch (e) {
            // Fallback to default questions
        }
        return DEFAULT_QUESTIONS;
    }

    function saveQuestions() {
        try {
            localStorage.setItem(STORAGE_KEY, JSON.stringify(questions));
        } catch (e) {
            // Ignore storage quota issues
        }
    }

    function loadVotedIds() {
        try {
            const raw = localStorage.getItem(VOTED_KEY);
            return raw ? new Set(JSON.parse(raw)) : new Set();
        } catch (e) {
            return new Set();
        }
    }

    function saveVotedIds() {
        try {
            localStorage.setItem(VOTED_KEY, JSON.stringify(Array.from(votedIds)));
        } catch (e) {
            // Ignore
        }
    }

    function escapeHtml(str) {
        return String(str)
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;')
            .replace(/'/g, '&#39;');
    }

    function getFilteredQuestions() {
        return questions.filter((q) => {
            const matchesCourse = selectedCourse === 'all' || q.course === selectedCourse;
            const isAnswered = q.replies && q.replies.length > 0;
            const matchesStatus =
                selectedStatus === 'all' ||
                (selectedStatus === 'answered' && isAnswered) ||
                (selectedStatus === 'open' && !isAnswered);

            const haystack = [q.title, q.course, q.category, q.details, q.author, ...(q.tags || [])]
                .join(' ')
                .toLowerCase();
            const matchesSearch = !searchQuery || haystack.includes(searchQuery.toLowerCase());

            return matchesCourse && matchesStatus && matchesSearch;
        });
    }

    function renderQuestions() {
        const filtered = getFilteredQuestions();
        countBadge.textContent = `${filtered.length} ${filtered.length === 1 ? 'Question' : 'Questions'}`;

        if (filtered.length === 0) {
            feedList.innerHTML = '';
            emptyState.hidden = false;
            return;
        }

        emptyState.hidden = true;
        feedList.innerHTML = filtered
            .map((q) => {
                const isAnswered = q.replies && q.replies.length > 0;
                const isVoted = votedIds.has(q.id);
                const isReplyOpen = openReplyBoxes.has(q.id);

                const tagsHtml = (q.tags || [])
                    .map((tag) => `<span class="qa-tag">#${escapeHtml(tag)}</span>`)
                    .join('');

                const codeHtml = q.code
                    ? `<pre class="qa-code-block"><code>${escapeHtml(q.code)}</code></pre>`
                    : '';

                const repliesHtml = (q.replies || [])
                    .map(
                        (r) => `
            <div class="qa-reply-item">
              <div class="qa-reply-head">
                <div>
                  <strong>${escapeHtml(r.author)}</strong>
                  ${r.isMentor ? '<span class="qa-mentor-badge">Verified Senior</span>' : ''}
                </div>
                <span class="qa-meta-time">${escapeHtml(r.createdAt)}</span>
              </div>
              <p class="qa-reply-text">${escapeHtml(r.text)}</p>
            </div>
          `
                    )
                    .join('');

                return `
          <article class="qa-card" data-question-id="${escapeHtml(q.id)}">
            <div class="qa-card-top">
              <div class="qa-badges">
                <span class="qa-course-chip">${escapeHtml(q.course)}</span>
                <span class="qa-tag">${escapeHtml(q.category)}</span>
                <span class="qa-status-chip ${isAnswered ? 'qa-status-chip--answered' : 'qa-status-chip--open'}">
                  ${isAnswered ? `Answered (${q.replies.length})` : 'Needs Answer'}
                </span>
              </div>
              <span class="qa-meta-time">${escapeHtml(q.createdAt)}</span>
            </div>

            <h3 class="qa-title">${escapeHtml(q.title)}</h3>
            <p class="qa-body">${escapeHtml(q.details)}</p>
            ${codeHtml}
            ${tagsHtml ? `<div class="qa-tags-row">${tagsHtml}</div>` : ''}

            <div class="qa-card-footer">
              <span class="qa-author-info">Asked by <strong>${escapeHtml(q.author)}</strong></span>
              <div class="qa-actions">
                <button
                  type="button"
                  class="qa-action-btn ${isVoted ? 'is-voted' : ''}"
                  data-action="upvote"
                  data-id="${escapeHtml(q.id)}"
                  aria-pressed="${isVoted}"
                >
                  <span class="material-symbols-outlined" style="font-size: 16px;" aria-hidden="true">thumb_up</span>
                  <span>Helpful (${q.upvotes})</span>
                </button>
                <button
                  type="button"
                  class="qa-action-btn"
                  data-action="toggle-reply"
                  data-id="${escapeHtml(q.id)}"
                  aria-expanded="${isReplyOpen}"
                >
                  <span class="material-symbols-outlined" style="font-size: 16px;" aria-hidden="true">chat_bubble</span>
                  <span>${isReplyOpen ? 'Hide Replies' : `Replies (${q.replies.length})`}</span>
                </button>
              </div>
            </div>

            ${isReplyOpen
                        ? `
              <div class="qa-replies-box">
                ${repliesHtml || '<p class="field-hint">No replies yet. Be the first peer or senior to share a hint!</p>'}
                <form class="qa-reply-form" data-reply-form="${escapeHtml(q.id)}">
                  <div class="qa-reply-row">
                    <input
                      type="text"
                      class="form-control"
                      name="replyAuthor"
                      placeholder="Your Name / Roll No. (e.g. Ali 23I-1102)"
                      required
                    />
                  </div>
                  <div class="qa-reply-row">
                    <input
                      type="text"
                      class="form-control"
                      name="replyText"
                      placeholder="Write a clear explanation or hint..."
                      required
                    />
                    <button type="submit" class="btn btn-primary btn-sm">Reply</button>
                  </div>
                </form>
              </div>
            `
                        : ''
                    }
          </article>
        `;
            })
            .join('');
    }

    // Event Listeners: Search & Filter
    searchInput.addEventListener('input', (e) => {
        searchQuery = e.target.value.trim();
        renderQuestions();
    });

    courseFilter.addEventListener('change', (e) => {
        selectedCourse = e.target.value;
        renderQuestions();
    });

    statusPills.forEach((pill) => {
        pill.addEventListener('click', () => {
            statusPills.forEach((p) => p.classList.remove('is-active'));
            pill.classList.add('is-active');
            selectedStatus = pill.dataset.statusPill;
            renderQuestions();
        });
    });

    resetFiltersBtn.addEventListener('click', () => {
        searchQuery = '';
        selectedCourse = 'all';
        selectedStatus = 'all';
        searchInput.value = '';
        courseFilter.value = 'all';
        statusPills.forEach((p) => p.classList.toggle('is-active', p.dataset.statusPill === 'all'));
        renderQuestions();
    });

    // Event Delegation: Upvotes, Toggle Replies & Submit Reply
    feedList.addEventListener('click', (e) => {
        const btn = e.target.closest('[data-action]');
        if (!btn) return;

        const id = btn.dataset.id;
        const action = btn.dataset.action;

        if (action === 'upvote') {
            const target = questions.find((q) => q.id === id);
            if (!target) return;

            if (votedIds.has(id)) {
                votedIds.delete(id);
                target.upvotes = Math.max(0, target.upvotes - 1);
            } else {
                votedIds.add(id);
                target.upvotes += 1;
            }
            saveVotedIds();
            saveQuestions();
            renderQuestions();
        } else if (action === 'toggle-reply') {
            if (openReplyBoxes.has(id)) {
                openReplyBoxes.delete(id);
            } else {
                openReplyBoxes.add(id);
            }
            renderQuestions();
        }
    });

    feedList.addEventListener('submit', (e) => {
        const form = e.target.closest('[data-reply-form]');
        if (!form) return;
        e.preventDefault();

        const id = form.dataset.replyForm;
        const authorInput = form.querySelector('[name="replyAuthor"]');
        const textInput = form.querySelector('[name="replyText"]');
        const author = authorInput.value.trim();
        const text = textInput.value.trim();

        if (!author || !text) return;

        const target = questions.find((q) => q.id === id);
        if (!target) return;

        target.replies.push({
            id: 'r-' + Date.now(),
            author,
            isMentor: false,
            text,
            createdAt: 'Just now'
        });

        openReplyBoxes.add(id);
        saveQuestions();
        renderQuestions();
    });

    // Post New Question Form Validation & Submission
    function clearFormErrors() {
        ['qa-title-error', 'qa-course-error', 'qa-details-error', 'qa-author-error'].forEach((id) => {
            const el = document.getElementById(id);
            if (el) el.textContent = '';
        });
        formBanner.hidden = true;
    }

    askForm.addEventListener('submit', (e) => {
        e.preventDefault();
        clearFormErrors();

        const title = document.getElementById('qa-title').value.trim();
        const course = document.getElementById('qa-course').value;
        const category = document.getElementById('qa-category').value;
        const details = document.getElementById('qa-details').value.trim();
        const code = document.getElementById('qa-code').value.trim();
        const author = document.getElementById('qa-author').value.trim();
        const rawTags = document.getElementById('qa-tags').value;

        let hasError = false;

        if (title.length < 10) {
            document.getElementById('qa-title-error').textContent = 'Please enter a descriptive title (at least 10 characters).';
            hasError = true;
        }
        if (!course) {
            document.getElementById('qa-course-error').textContent = 'Please select a course.';
            hasError = true;
        }
        if (details.length < 15) {
            document.getElementById('qa-details-error').textContent = 'Please explain your question or what you tried (at least 15 characters).';
            hasError = true;
        }
        if (!author) {
            document.getElementById('qa-author-error').textContent = 'Please enter your name or FAST roll number.';
            hasError = true;
        }

        if (hasError) {
            formBannerText.textContent = 'Please fix the highlighted fields before publishing your question.';
            formBanner.hidden = false;
            return;
        }

        const tags = rawTags
            .split(',')
            .map((t) => t.trim().toLowerCase().replace(/^#/, ''))
            .filter(Boolean)
            .slice(0, 4);

        const newQuestion = {
            id: 'q-' + Date.now(),
            title,
            course,
            category,
            details,
            code,
            author,
            tags,
            upvotes: 1,
            createdAt: 'Just now',
            replies: []
        };

        questions.unshift(newQuestion);
        votedIds.add(newQuestion.id);
        openReplyBoxes.add(newQuestion.id);
        saveQuestions();
        saveVotedIds();

        askForm.reset();
        renderQuestions();

        confirmHeading.textContent = title;
        modalBackdrop.hidden = false;
    });

    // Confirmation Modal & Mobile Menu Handlers
    function closeModal() {
        modalBackdrop.hidden = true;
    }

    modalCloseX.addEventListener('click', closeModal);
    modalDoneBtn.addEventListener('click', closeModal);
    modalBackdrop.addEventListener('click', (e) => {
        if (e.target === modalBackdrop) closeModal();
    });

    const mobileToggle = document.getElementById('mobile-menu-toggle');
    const mobileDrawer = document.getElementById('mobile-nav-drawer');
    const mobileIcon = document.getElementById('mobile-menu-icon');

    if (mobileToggle && mobileDrawer) {
        mobileToggle.addEventListener('click', () => {
            const isExpanded = mobileToggle.getAttribute('aria-expanded') === 'true';
            mobileToggle.setAttribute('aria-expanded', String(!isExpanded));
            mobileDrawer.hidden = isExpanded;
            if (mobileIcon) mobileIcon.textContent = isExpanded ? 'menu' : 'close';
        });
    }

    // Sync Navbar Logged-In Session if user logged in on auth.html
    try {
        const sessionRaw = localStorage.getItem('fastutor_current_user') || localStorage.getItem('fastutor_session');
        if (sessionRaw) {
            const user = JSON.parse(sessionRaw);
            const displayName = user.name || user.fullName || user.email || 'Student';
            const roleLabel = user.role || 'Student';

            const guestNav = document.getElementById('nav-guest-actions');
            const userNav = document.getElementById('nav-user-actions');
            const mobileGuest = document.getElementById('mobile-guest-actions');
            const mobileUser = document.getElementById('mobile-user-actions');

            if (guestNav && userNav) {
                guestNav.hidden = true;
                userNav.hidden = false;
                document.getElementById('nav-user-name').textContent = displayName;
                document.getElementById('nav-user-role').textContent = roleLabel;
                document.getElementById('nav-user-avatar').textContent = displayName.charAt(0).toUpperCase();
            }
            if (mobileGuest && mobileUser) {
                mobileGuest.hidden = true;
                mobileUser.hidden = false;
                document.getElementById('mobile-user-name').textContent = displayName;
                document.getElementById('mobile-user-role').textContent = roleLabel;
            }

            const authorField = document.getElementById('qa-author');
            if (authorField && !authorField.value) {
                authorField.value = displayName;
            }

            const handleLogout = () => {
                localStorage.removeItem('fastutor_current_user');
                localStorage.removeItem('fastutor_session');
                window.location.reload();
            };
            document.getElementById('nav-logout-btn')?.addEventListener('click', handleLogout);
            document.getElementById('mobile-logout-btn')?.addEventListener('click', handleLogout);
        }
    } catch (e) {
        // Ignore session parse errors
    }

    // Initial Render
    renderQuestions();
})();