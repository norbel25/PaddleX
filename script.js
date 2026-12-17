/**
 * PaddleX Public Landing Page — Interactive Controls & Configuration
 *
 * Replace the empty placeholder strings inside APP_CONFIG once your
 * official app store listings, contact channels, and legal pages are live.
 */
const APP_CONFIG = {
  // Feature flags (automatically enable live links when URLs are provided)
  isLaunchReady: false,

  // App Download Destinations (leave empty "" until approved)
  appStoreUrl: "",
  playStoreUrl: "",
  webAppUrl: "",

  // Official Contact & Social Channels (leave empty "" until approved)
  contactEmail: "",
  socialFacebookUrl: "",
  socialInstagramUrl: "",

  // Legal Documentation URLs (leave empty "" until finalized)
  privacyPolicyUrl: "",
  termsUrl: "",
};

document.addEventListener("DOMContentLoaded", () => {
  const menuToggle = document.getElementById("menu-toggle");
  const menuClose = document.getElementById("menu-close");
  const mobileDrawer = document.getElementById("mobile-nav-drawer");
  const drawerLinks = document.querySelectorAll("[data-drawer-link]");
  const downloadTriggers = document.querySelectorAll("[data-download-trigger]");
  const downloadModal = document.getElementById("download-modal");
  const modalCloseX = document.getElementById("modal-close-x");
  const modalKicker = document.getElementById("modal-kicker");
  const modalTitle = document.getElementById("download-modal-title");
  const modalDesc = document.getElementById("download-modal-desc");
  const modalStoreLinks = document.getElementById("modal-store-links");
  const modalContactJump = document.getElementById("modal-contact-jump");
  const configLinks = document.querySelectorAll("[data-config-link]");

  const prefersReducedMotion = () =>
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const smoothScrollToHash = (hash) => {
    if (!hash || !hash.startsWith("#")) return;
    const target = document.querySelector(hash);
    if (!target) return;

    requestAnimationFrame(() => {
      target.scrollIntoView({
        behavior: prefersReducedMotion() ? "auto" : "smooth",
        block: "start",
      });
      if (window.location.hash !== hash) {
        history.pushState(null, "", hash);
      }
    });
  };

  /* ------------------------------------------------------------------------
     1. Fallback for `closedby="any"` on <dialog> (for Safari / older engines)
     ------------------------------------------------------------------------ */
  if (!("closedBy" in HTMLDialogElement.prototype)) {
    const isOutsideDialog = (event, dialog) => {
      const rect = dialog.getBoundingClientRect();
      return (
        event.clientX < rect.left ||
        event.clientX > rect.right ||
        event.clientY < rect.top ||
        event.clientY > rect.bottom
      );
    };

    document.querySelectorAll('dialog[closedby="any"]').forEach((dialog) => {
      let pressedOutside = false;

      dialog.addEventListener("pointerdown", (event) => {
        pressedOutside = isOutsideDialog(event, dialog);
      });

      dialog.addEventListener("pointerup", (event) => {
        if (pressedOutside && isOutsideDialog(event, dialog) && dialog.open) {
          dialog.close("backdrop");
        }
        pressedOutside = false;
      });
    });
  }

  /* ------------------------------------------------------------------------
     2. Mobile Hamburger Drawer
     ------------------------------------------------------------------------ */
  if (menuToggle && mobileDrawer) {
    menuToggle.addEventListener("click", () => {
      if (!mobileDrawer.open) {
        mobileDrawer.showModal();
        menuToggle.setAttribute("aria-expanded", "true");
      }
    });

    if (menuClose) {
      menuClose.addEventListener("click", () => {
        mobileDrawer.close("close-button");
      });
    }

    mobileDrawer.addEventListener("close", () => {
      menuToggle.setAttribute("aria-expanded", "false");
      mobileDrawer.returnValue = "";
    });

    drawerLinks.forEach((link) => {
      link.addEventListener("click", (event) => {
        const href = link.getAttribute("href");
        if (href && href.startsWith("#")) {
          event.preventDefault();
          mobileDrawer.close("navigate");
          smoothScrollToHash(href);
        }
      });
    });

    const desktopQuery = window.matchMedia("(min-width: 64rem)");
    desktopQuery.addEventListener("change", (event) => {
      if (event.matches && mobileDrawer.open) {
        mobileDrawer.close("viewport-change");
      }
    });
  }

  /* ------------------------------------------------------------------------
     3. Download App Modal & Configurable Store Links
     ------------------------------------------------------------------------ */
  const createStoreRow = (label, url) => {
    const row = document.createElement("div");
    row.className = "store-row";

    const nameEl = document.createElement("span");
    nameEl.textContent = label;
    row.appendChild(nameEl);

    if (url) {
      const actionLink = document.createElement("a");
      actionLink.className = "store-link-btn";
      actionLink.href = url;
      actionLink.target = "_blank";
      actionLink.rel = "noopener noreferrer";
      actionLink.textContent = "Open Link";
      row.appendChild(actionLink);
    } else {
      const badge = document.createElement("span");
      badge.className = "store-badge-pending";
      badge.textContent = "Coming soon";
      row.appendChild(badge);
    }

    return row;
  };

  const openDownloadModal = () => {
    if (!downloadModal) return;

    const appStoreUrl = APP_CONFIG.appStoreUrl.trim();
    const playStoreUrl = APP_CONFIG.playStoreUrl.trim();
    const webAppUrl = APP_CONFIG.webAppUrl.trim();
    const hasConfiguredStore = Boolean(appStoreUrl || playStoreUrl || webAppUrl);

    modalStoreLinks.replaceChildren();
    modalContactJump.hidden = false;

    if (hasConfiguredStore) {
      modalKicker.textContent = "GET PADDLEX";
      modalTitle.textContent = "Download PaddleX";
      modalDesc.textContent =
        "Choose an available platform link below to get PaddleX for your device.";

      if (appStoreUrl) {
        modalStoreLinks.appendChild(createStoreRow("Apple App Store", appStoreUrl));
      }
      if (playStoreUrl) {
        modalStoreLinks.appendChild(createStoreRow("Google Play", playStoreUrl));
      }
      if (webAppUrl) {
        modalStoreLinks.appendChild(createStoreRow("Web App", webAppUrl));
      }
    } else {
      modalKicker.textContent = "PADDLEX APP ACCESS";
      modalTitle.textContent = "Store Links Coming Soon";
      modalDesc.replaceChildren(
        document.createTextNode(
          "Official Apple App Store and Google Play download links are not published yet. Configure live URLs in "
        ),
        Object.assign(document.createElement("code"), { textContent: "APP_CONFIG" }),
        document.createTextNode(" inside "),
        Object.assign(document.createElement("code"), { textContent: "script.js" }),
        document.createTextNode(" once approved.")
      );

      modalStoreLinks.appendChild(createStoreRow("Apple App Store", ""));
      modalStoreLinks.appendChild(createStoreRow("Google Play", ""));
    }

    downloadModal.showModal();
  };

  const openPlaceholderModal = (label, configKey) => {
    if (!downloadModal) return;

    modalStoreLinks.replaceChildren();
    modalKicker.textContent = "PLACEHOLDER LINK";
    modalTitle.textContent = `${label} Pending`;
    modalDesc.replaceChildren(
      document.createTextNode(
        `This placeholder link does not point to a live URL yet. Set "${configKey}" in `
      ),
      Object.assign(document.createElement("code"), { textContent: "APP_CONFIG" }),
      document.createTextNode(" inside "),
      Object.assign(document.createElement("code"), { textContent: "script.js" }),
      document.createTextNode(" when your official URL or email is ready.")
    );
    modalContactJump.hidden = true;

    downloadModal.showModal();
  };

  downloadTriggers.forEach((trigger) => {
    trigger.addEventListener("click", () => {
      if (mobileDrawer && mobileDrawer.open) {
        mobileDrawer.close("download-trigger");
      }
      openDownloadModal();
    });
  });

  if (modalCloseX && downloadModal) {
    modalCloseX.addEventListener("click", () => {
      downloadModal.close("close-x");
    });
  }

  if (modalContactJump && downloadModal) {
    modalContactJump.addEventListener("click", (event) => {
      event.preventDefault();
      downloadModal.close("go-to-contact");
      smoothScrollToHash("#contact");
    });
  }

  if (downloadModal) {
    downloadModal.addEventListener("close", () => {
      downloadModal.returnValue = "";
    });
  }

  /* ------------------------------------------------------------------------
     4. Safe Footer Placeholder Links (No Broken Links During Testing)
     ------------------------------------------------------------------------ */
  configLinks.forEach((link) => {
    const configKey = link.dataset.configLink;
    const label = link.dataset.placeholderLabel || "Resource";
    const configuredValue = (APP_CONFIG[configKey] || "").trim();

    if (configuredValue) {
      if (configKey === "contactEmail") {
        link.href = configuredValue.startsWith("mailto:")
          ? configuredValue
          : `mailto:${configuredValue}`;
      } else {
        link.href = configuredValue;
        link.target = "_blank";
        link.rel = "noopener noreferrer";
      }

      const placeholderTag = link.querySelector(".placeholder-tag");
      if (placeholderTag) {
        placeholderTag.remove();
      }
    } else {
      link.addEventListener("click", (event) => {
        event.preventDefault();
        openPlaceholderModal(label, configKey);
      });
    }
  });

  /* ------------------------------------------------------------------------
     5. Sticky Header Elevation on Scroll
     ------------------------------------------------------------------------ */
  const siteHeader = document.querySelector(".site-header");
  if (siteHeader) {
    const syncHeaderScroll = () => {
      siteHeader.classList.toggle("is-scrolled", window.scrollY > 12);
    };
    syncHeaderScroll();
    window.addEventListener("scroll", syncHeaderScroll, { passive: true });
  }

  /* ------------------------------------------------------------------------
     6. Smooth Scroll-Triggered Section & Card Reveals
     ------------------------------------------------------------------------ */
  const reducedMotionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");

  if (!reducedMotionQuery.matches && "IntersectionObserver" in window) {
    const revealTargets = document.querySelectorAll(
      ".feature-copy, .feature-visual, .section-header-center, .step-card, .cta-banner, .footer-brand-col, .footer-col"
    );

    if (revealTargets.length > 0) {
      document.documentElement.classList.add("has-scroll-reveal");

      // Apply subtle stagger within multi-card grids
      document.querySelectorAll(".steps-grid .step-card").forEach((card, index) => {
        card.style.setProperty("--reveal-delay", `${index * 80}ms`);
      });
      document.querySelectorAll(".footer-grid > *").forEach((col, index) => {
        col.style.setProperty("--reveal-delay", `${index * 60}ms`);
      });

      const revealObserver = new IntersectionObserver(
        (entries, observer) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add("is-visible");
              observer.unobserve(entry.target);
            }
          });
        },
        {
          rootMargin: "0px 0px -6% 0px",
          threshold: 0.08,
        }
      );

      revealTargets.forEach((target) => {
        target.classList.add("reveal-target");
        const rect = target.getBoundingClientRect();
        if (rect.top < window.innerHeight * 0.92) {
          target.classList.add("is-visible");
        } else {
          revealObserver.observe(target);
        }
      });

      reducedMotionQuery.addEventListener("change", (event) => {
        if (event.matches) {
          document.documentElement.classList.remove("has-scroll-reveal");
          revealTargets.forEach((target) => target.classList.add("is-visible"));
          revealObserver.disconnect();
        }
      });
    }
  }
});
