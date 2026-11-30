/* ==========================================================================
   FASTutor — Shared helpers (header, modals, toasts, pagination, storage)
   Loaded with `defer` before each page's own script.
   ========================================================================== */

(function () {
  'use strict';

  /* ---------- DOM helpers ---------- */

  /** Tiny element builder. Text is always set via text nodes (no innerHTML). */
  function h(tag, props, ...kids) {
    const el = document.createElement(tag);
    Object.entries(props || {}).forEach(([key, value]) => {
      if (value === null || value === undefined || value === false) return;
      if (key === 'class') el.className = value;
      else if (key === 'text') el.textContent = value;
      else if (key.startsWith('on') && typeof value === 'function') {
        el.addEventListener(key.slice(2).toLowerCase(), value);
      } else el.setAttribute(key, value === true ? '' : value);
    });
    kids.flat(Infinity).forEach((kid) => {
      if (kid === null || kid === undefined || kid === false) return;
      el.append(kid.nodeType ? kid : document.createTextNode(String(kid)));
    });
    return el;
  }

  function icon(name, extraClass) {
    return h('span', {
      class: 'material-symbols-outlined' + (extraClass ? ' ' + extraClass : ''),
      'aria-hidden': 'true',
      text: name,
    });
  }

  function initials(name) {
    return String(name)
      .split(/\s+/)
      .filter(Boolean)
      .slice(0, 2)
      .map((word) => word[0].toUpperCase())
      .join('');
  }

  function debounce(fn, wait) {
    let timer;
    return (...args) => {
      clearTimeout(timer);
      timer = setTimeout(() => fn(...args), wait || 200);
    };
  }

  function formatPKR(amount) {
    return Number(amount) === 0 ? 'Free' : 'PKR ' + Number(amount).toLocaleString('en-US');
  }

  const store = {
    get(key, fallback) {
      try {
        const raw = localStorage.getItem(key);
        return raw === null ? fallback : JSON.parse(raw);
      } catch (e) {
        return fallback;
      }
    },
    set(key, value) {
      try {
        localStorage.setItem(key, JSON.stringify(value));
      } catch (e) {
        /* storage unavailable — prototype keeps working in memory */
      }
    },
  };

  /* ---------- Toasts ---------- */

  let toastStack = null;

  function toast(message, type) {
    const kind = type || 'success';
    if (!toastStack) {
      toastStack = h('div', { class: 'toast-stack', role: 'status', 'aria-live': 'polite' });
      document.body.append(toastStack);
    }
    const iconName = kind === 'error' ? 'error' : kind === 'info' ? 'info' : 'check_circle';
    const node = h('div', { class: 'toast toast--' + kind }, icon(iconName), h('span', { text: message }));
    toastStack.append(node);
    setTimeout(() => {
      node.style.transition = 'opacity 0.2s ease';
      node.style.opacity = '0';
      setTimeout(() => node.remove(), 220);
    }, 3800);
  }

  /* ---------- Modals ---------- */

  const Modal = (function () {
    const stack = [];
    let pressedOnBackdrop = false;

    function resolve(target) {
      return typeof target === 'string' ? document.getElementById(target) : target;
    }

    function open(target, opener) {
      const el = resolve(target);
      if (!el || stack.some((s) => s.el === el)) return;
      el.hidden = false;
      document.body.classList.add('modal-open');
      stack.push({ el, opener: opener || document.activeElement });
      const first =
        el.querySelector('[data-autofocus]') ||
        el.querySelector('input:not([type=hidden]), select, textarea, button');
      requestAnimationFrame(() => first && first.focus());
    }

    function close(target) {
      const el = resolve(target);
      if (!el) return;
      const index = stack.findIndex((s) => s.el === el);
      el.hidden = true;
      el.dispatchEvent(new CustomEvent('modalclose'));
      if (index > -1) {
        const [entry] = stack.splice(index, 1);
        if (entry.opener && document.contains(entry.opener)) entry.opener.focus();
      }
      if (!stack.length) document.body.classList.remove('modal-open');
    }

    document.addEventListener('keydown', (event) => {
      const top = stack[stack.length - 1];
      if (!top) return;
      if (event.key === 'Escape') {
        event.preventDefault();
        close(top.el);
        return;
      }
      if (event.key === 'Tab') {
        const focusable = Array.from(
          top.el.querySelectorAll(
            'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled])'
          )
        ).filter((node) => node.offsetParent !== null);
        if (!focusable.length) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    });

    document.addEventListener('mousedown', (event) => {
      pressedOnBackdrop = event.target.classList && event.target.classList.contains('modal-backdrop');
    });

    document.addEventListener('click', (event) => {
      if (pressedOnBackdrop && event.target.classList.contains('modal-backdrop')) {
        close(event.target);
      }
      const closer = event.target.closest('[data-close-modal]');
      if (closer) {
        const backdrop = closer.closest('.modal-backdrop');
        if (backdrop) close(backdrop);
      }
    });

    return { open, close };
  })();

  /* ---------- Pagination ---------- */

  function renderPagination(root, page, pages, onChange) {
    root.replaceChildren();
    if (pages < 1) return;
    const make = (label, target, opts) =>
      h(
        'button',
        {
          type: 'button',
          class: 'page-btn' + (opts.current ? ' is-active' : ''),
          disabled: opts.disabled,
          'aria-label': opts.label,
          'aria-current': opts.current ? 'page' : null,
          onClick: () => onChange(target),
        },
        label
      );
    root.append(make('\u2039', page - 1, { disabled: page <= 1, label: 'Previous page' }));
    for (let i = 1; i <= pages; i += 1) {
      root.append(make(String(i), i, { current: i === page, label: 'Page ' + i }));
    }
    root.append(make('\u203A', page + 1, { disabled: page >= pages, label: 'Next page' }));
  }

  /* ---------- Header & filter toggle ---------- */

  function initHeader() {
    const header = document.getElementById('siteHeader');
    const button = document.getElementById('mobileMenuBtn');
    const drawer = document.getElementById('mobileNav');

    if (header) {
      const onScroll = () => header.classList.toggle('is-scrolled', window.scrollY > 8);
      onScroll();
      window.addEventListener('scroll', onScroll, { passive: true });
    }

    if (button && drawer) {
      const setOpen = (open) => {
        drawer.hidden = !open;
        button.setAttribute('aria-expanded', String(open));
        button.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
        button.firstElementChild.textContent = open ? 'close' : 'menu';
      };
      button.addEventListener('click', () => setOpen(drawer.hidden));
      window.addEventListener('resize', () => {
        if (window.innerWidth >= 1024) setOpen(false);
      });
    }
  }

  function initFilterToggle() {
    const button = document.querySelector('[data-filter-toggle]');
    const panel = document.querySelector('.filter-panel');
    if (!button || !panel) return;
    button.addEventListener('click', () => {
      const open = panel.classList.toggle('is-open');
      button.setAttribute('aria-expanded', String(open));
    });
  }

  document.addEventListener('DOMContentLoaded', () => {
    initHeader();
    initFilterToggle();
  });

  window.FASTutor = { h, icon, initials, debounce, formatPKR, store, toast, Modal, renderPagination };
})();
