/* ==========================================================================
   FASTutor — Canonical Header & Navigation Controller
   Owns sticky header elevation, mobile drawer, keyboard-accessible "More"
   dropdown, outside-click / Escape closing, and localStorage session state.
   ========================================================================== */

(() => {
  "use strict";

  const SESSION_KEY = "fastutor_session";
  const DESKTOP_BREAKPOINT = 1320;

  let initialized = false;

  const getRelativePrefix = () => {
    const path = window.location.pathname.replace(/\\/g, "/");
    return path.includes("/pages/") ? "../" : "./";
  };

  const readSession = () => {
    try {
      const raw = window.localStorage.getItem(SESSION_KEY);
      if (!raw) return null;
      const parsed = JSON.parse(raw);
      return parsed && typeof parsed === "object" ? parsed : null;
    } catch (err) {
      return null;
    }
  };

  const getDisplayName = (session) => {
    if (!session) return "Student";
    if (session.name && String(session.name).trim()) return String(session.name).trim();
    if (session.fullName && String(session.fullName).trim()) return String(session.fullName).trim();
    if (session.email && String(session.email).includes("@")) {
      return String(session.email).split("@")[0];
    }
    return "FASTian";
  };

  const getInitials = (name) => {
    const parts = String(name || "F").trim().split(/\s+/).filter(Boolean);
    if (parts.length >= 2) {
      return (parts[0][0] + parts[1][0]).toUpperCase();
    }
    return (parts[0] || "F").slice(0, 2).toUpperCase();
  };

  const getDashboardHref = (role) => {
    const prefix = getRelativePrefix();
    return role === "tutor"
      ? `${prefix}pages/tutor-dashboard.html`
      : `${prefix}pages/dashboard.html`;
  };

  const getDom = () => ({
    siteHeader: document.getElementById("site-header"),
    mobileMenuToggle: document.getElementById("mobile-menu-toggle"),
    mobileMenuIcon: document.getElementById("mobile-menu-icon"),
    mobileNavDrawer: document.getElementById("mobile-nav-drawer"),
    dropdownWrap: document.querySelector("[data-nav-dropdown]"),
    dropdownToggle: document.getElementById("nav-more-toggle"),
    dropdownMenu: document.getElementById("nav-more-menu"),
    navGuestActions: document.getElementById("nav-guest-actions"),
    navUserActions: document.getElementById("nav-user-actions"),
    navUserAvatar: document.getElementById("nav-user-avatar"),
    navUserName: document.getElementById("nav-user-name"),
    navDashboardLink: document.getElementById("nav-dashboard-link"),
    navLogoutBtn: document.getElementById("nav-logout-btn"),
    mobileGuestActions: document.getElementById("mobile-guest-actions"),
    mobileUserActions: document.getElementById("mobile-user-actions"),
    mobileUserName: document.getElementById("mobile-user-name"),
    mobileUserRole: document.getElementById("mobile-user-role"),
    mobileDashboardLink: document.getElementById("mobile-dashboard-link"),
    mobileLogoutBtn: document.getElementById("mobile-logout-btn"),
  });

  const setMenuOpen = (isOpen) => {
    const { mobileMenuToggle, mobileMenuIcon, mobileNavDrawer } = getDom();
    if (!mobileMenuToggle || !mobileNavDrawer || !mobileMenuIcon) return;
    mobileNavDrawer.hidden = !isOpen;
    mobileMenuToggle.setAttribute("aria-expanded", String(Boolean(isOpen)));
    mobileMenuIcon.textContent = isOpen ? "close" : "menu";
  };

  const closeMenu = () => setMenuOpen(false);
  const openMenu = () => setMenuOpen(true);

  const setDropdownOpen = (isOpen, { returnFocus = false } = {}) => {
    const { dropdownToggle, dropdownMenu } = getDom();
    if (!dropdownToggle || !dropdownMenu) return;
    dropdownMenu.hidden = !isOpen;
    dropdownToggle.setAttribute("aria-expanded", String(Boolean(isOpen)));
    if (!isOpen && returnFocus) {
      dropdownToggle.focus();
    }
  };

  const closeDropdown = (returnFocus = false) => setDropdownOpen(false, { returnFocus });

  const syncSession = () => {
    const {
      navGuestActions,
      navUserActions,
      navUserAvatar,
      navUserName,
      navDashboardLink,
      mobileGuestActions,
      mobileUserActions,
      mobileUserName,
      mobileUserRole,
      mobileDashboardLink,
    } = getDom();

    const session = readSession();
    const isLoggedIn = Boolean(session);

    if (navGuestActions) navGuestActions.hidden = isLoggedIn;
    if (navUserActions) navUserActions.hidden = !isLoggedIn;
    if (mobileGuestActions) mobileGuestActions.hidden = isLoggedIn;
    if (mobileUserActions) mobileUserActions.hidden = !isLoggedIn;

    if (!isLoggedIn) return;

    const displayName = getDisplayName(session);
    const role = session.role === "tutor" ? "tutor" : "student";
    const roleLabel =
      (role === "tutor" ? "Verified Senior Tutor" : "Verified FAST Student") +
      (session.campus ? ` • ${session.campus}` : "");
    const dashboardHref = getDashboardHref(role);

    if (navUserAvatar) navUserAvatar.textContent = getInitials(displayName);
    if (navUserName) navUserName.textContent = displayName;
    if (navDashboardLink) navDashboardLink.setAttribute("href", dashboardHref);

    if (mobileUserName) mobileUserName.textContent = displayName;
    if (mobileUserRole) mobileUserRole.textContent = roleLabel;
    if (mobileDashboardLink) mobileDashboardLink.setAttribute("href", dashboardHref);
  };

  const logout = () => {
    try {
      window.localStorage.removeItem(SESSION_KEY);
      window.localStorage.removeItem("fastutor_current_user");
    } catch (err) {
      // Ignore storage errors
    }
    syncSession();
    closeMenu();
    closeDropdown(false);
    document.dispatchEvent(new CustomEvent("fastutor:session-change"));
    document.dispatchEvent(new CustomEvent("fastutor:nav-logout"));
  };

  const init = () => {
    if (initialized) {
      syncSession();
      return;
    }
    initialized = true;

    const {
      siteHeader,
      mobileMenuToggle,
      mobileNavDrawer,
      dropdownWrap,
      dropdownToggle,
      dropdownMenu,
      navLogoutBtn,
      mobileLogoutBtn,
    } = getDom();

    // 1. Scroll shadow (.is-scrolled)
    const updateHeaderScroll = () => {
      if (!siteHeader) return;
      siteHeader.classList.toggle("is-scrolled", window.scrollY > 12);
    };
    window.addEventListener("scroll", updateHeaderScroll, { passive: true });
    updateHeaderScroll();

    // 2. Mobile drawer toggle
    if (mobileMenuToggle && mobileNavDrawer) {
      mobileMenuToggle.addEventListener("click", () => {
        const willOpen = mobileNavDrawer.hidden;
        if (willOpen) closeDropdown(false);
        setMenuOpen(willOpen);
      });

      mobileNavDrawer.addEventListener("click", (event) => {
        if (event.target.closest("a")) {
          closeMenu();
        }
      });
    }

    // 3. Keyboard-accessible "More" dropdown
    if (dropdownToggle && dropdownMenu) {
      const getMenuItems = () =>
        Array.from(dropdownMenu.querySelectorAll('[role="menuitem"]'));

      dropdownToggle.addEventListener("click", () => {
        const willOpen = dropdownMenu.hidden;
        if (willOpen) closeMenu();
        setDropdownOpen(willOpen);
      });

      dropdownToggle.addEventListener("keydown", (event) => {
        if (event.key === "ArrowDown" || event.key === "ArrowUp") {
          event.preventDefault();
          const items = getMenuItems();
          if (!items.length) return;
          setDropdownOpen(true);
          const target =
            event.key === "ArrowUp" ? items[items.length - 1] : items[0];
          target.focus();
        } else if (event.key === "Escape" && !dropdownMenu.hidden) {
          event.preventDefault();
          closeDropdown(true);
        }
      });

      dropdownMenu.addEventListener("keydown", (event) => {
        const items = getMenuItems();
        if (!items.length) return;
        const currentIndex = items.indexOf(document.activeElement);

        if (event.key === "ArrowDown") {
          event.preventDefault();
          const nextIndex = currentIndex >= 0 ? (currentIndex + 1) % items.length : 0;
          items[nextIndex].focus();
        } else if (event.key === "ArrowUp") {
          event.preventDefault();
          const prevIndex =
            currentIndex >= 0
              ? (currentIndex - 1 + items.length) % items.length
              : items.length - 1;
          items[prevIndex].focus();
        } else if (event.key === "Home") {
          event.preventDefault();
          items[0].focus();
        } else if (event.key === "End") {
          event.preventDefault();
          items[items.length - 1].focus();
        } else if (event.key === "Escape") {
          event.preventDefault();
          closeDropdown(true);
        }
      });

      dropdownMenu.addEventListener("click", (event) => {
        if (event.target.closest("a")) {
          closeDropdown(false);
        }
      });

      if (dropdownWrap) {
        dropdownWrap.addEventListener("focusout", (event) => {
          if (!dropdownMenu.hidden && !dropdownWrap.contains(event.relatedTarget)) {
            closeDropdown(false);
          }
        });
      }
    }

    // 4. Outside-click & Escape close
    document.addEventListener("click", (event) => {
      if (
        dropdownWrap &&
        dropdownMenu &&
        !dropdownMenu.hidden &&
        !dropdownWrap.contains(event.target)
      ) {
        closeDropdown(false);
      }

      if (
        siteHeader &&
        mobileNavDrawer &&
        !mobileNavDrawer.hidden &&
        !siteHeader.contains(event.target)
      ) {
        closeMenu();
      }
    });

    document.addEventListener("keydown", (event) => {
      if (event.key !== "Escape") return;

      if (dropdownMenu && !dropdownMenu.hidden) {
        const focusInsideDropdown = dropdownWrap && dropdownWrap.contains(document.activeElement);
        closeDropdown(Boolean(focusInsideDropdown));
      }

      if (mobileNavDrawer && !mobileNavDrawer.hidden) {
        const focusInsideDrawer =
          mobileNavDrawer.contains(document.activeElement) ||
          document.activeElement === mobileMenuToggle;
        closeMenu();
        if (focusInsideDrawer && mobileMenuToggle) {
          mobileMenuToggle.focus();
        }
      }
    });

    window.addEventListener("resize", () => {
      if (
        window.innerWidth >= DESKTOP_BREAKPOINT &&
        mobileNavDrawer &&
        !mobileNavDrawer.hidden
      ) {
        closeMenu();
      }
    });

    // 5. Logged-in session bar & logout
    if (navLogoutBtn) navLogoutBtn.addEventListener("click", logout);
    if (mobileLogoutBtn) mobileLogoutBtn.addEventListener("click", logout);

    window.addEventListener("storage", (event) => {
      if (event.key === SESSION_KEY || event.key === null) {
        syncSession();
      }
    });

    document.addEventListener("fastutor:session-change", syncSession);

    syncSession();
  };

  window.FASTutorNav = {
    closeMenu,
    openMenu,
    closeDropdown,
    syncSession,
    logout,
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
