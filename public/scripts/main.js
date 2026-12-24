/* global Swiper */

(function () {
  "use strict";

  function init() {
    // Accordion
    // ----------------------------------------
    const accordions = document.querySelectorAll("[data-accordion]");
    accordions.forEach((header) => {
      header.addEventListener("click", () => {
        const accordionItem = header.parentElement;
        accordionItem.classList.toggle("active");
      });
    });

    // Tab
    // ----------------------------------------
    function setActiveTab(tabGroup, tabName) {
      const tabsNav = tabGroup.querySelector("[data-tab-nav]");
      const tabsContent = tabGroup.querySelector("[data-tab-content]");
      if (!tabsNav || !tabsContent) return;

      tabsNav.querySelectorAll("[data-tab]").forEach((tabNavItem) => {
        tabNavItem.classList.remove("active");
      });
      tabsContent.querySelectorAll("[data-tab-panel]").forEach((tabPane) => {
        tabPane.classList.remove("active");
      });

      const selectedTabNavItem = tabsNav.querySelector(
        `[data-tab="${tabName}"]`,
      );
      if (selectedTabNavItem) selectedTabNavItem.classList.add("active");
      const selectedTabPane = tabsContent.querySelector(
        `[data-tab-panel="${tabName}"]`,
      );
      if (selectedTabPane) selectedTabPane.classList.add("active");
    }

    const tabGroups = document.querySelectorAll("[data-tab-group]");
    tabGroups.forEach((tabGroup) => {
      const tabsNav = tabGroup.querySelector("[data-tab-nav]");
      if (!tabsNav) return;
      const tabsNavItem = tabsNav.querySelectorAll("[data-tab]");
      if (!tabsNavItem.length) return;
      const activeTabName = tabsNavItem[0].getAttribute("data-tab");
      setActiveTab(tabGroup, activeTabName);

      tabsNavItem.forEach((tabNavItem) => {
        tabNavItem.addEventListener("click", () => {
          const tabName = tabNavItem.dataset.tab;
          setActiveTab(tabGroup, tabName);
        });
      });
    });

    const tablist = document.querySelectorAll("[data-tab-nav] [data-tab]");
    function tabsHandler(event) {
      let index = Array.from(tablist).indexOf(event.currentTarget);
      let numbTabs = tablist.length;
      let nextId;
      if (numbTabs > 1) {
        if (event.key === "ArrowRight") {
          nextId = tablist[(index + 1) % numbTabs];
          nextId.focus();
          nextId.click();
        }
        if (event.key === "ArrowLeft") {
          nextId = tablist[(index - 1 + numbTabs) % numbTabs];
          nextId.focus();
          nextId.click();
        }
      }
    }
    tablist.forEach(function (tab) {
      tab.addEventListener("keydown", tabsHandler);
    });

    // Modal
    // ----------------------------------------
    const openModalButtons = document.querySelectorAll("[data-modal-open]");
    const closeModalButtons = document.querySelectorAll("[data-modal-close]");

    function openModal(modal) {
      if (!modal) return;
      const overlay = modal.querySelector("[data-modal-overlay]");
      modal.style.display = "block";
      if (overlay) overlay.style.display = "block";
    }

    function closeModal(modal) {
      if (!modal) return;
      const overlay = modal.querySelector("[data-modal-overlay]");
      modal.style.display = "none";
      if (overlay) overlay.style.display = "none";
    }

    openModalButtons.forEach((button) => {
      button.addEventListener("click", () => {
        const modal = button.nextElementSibling;
        openModal(modal);
      });
    });

    closeModalButtons.forEach((button) => {
      button.addEventListener("click", () => {
        const modal = button.closest("[data-modal]");
        closeModal(modal);
      });
    });

    // Starred Box
    const mainFeatureStarred = document.querySelectorAll("[data-is-starred]");
    mainFeatureStarred.forEach((el) => {
      const isStarred = el.getAttribute("data-is-starred");
      el.style.display = isStarred === "true" ? "block" : "none";
    });

    // BN Cards indent on desktop
    const bnCardsLayout = () => {
      const bnCards = document.querySelectorAll("[data-bn-card]");
      bnCards.forEach((card) => {
        const cardNumber = card.getAttribute("data-bn-card");
        if (cardNumber) {
          if (window.innerWidth > 1280) {
            card.style.marginInline = `${(cardNumber - 1) * 38}px`;
          } else {
            card.style.marginInline = "0px";
          }
        }
      });
    };
    window.addEventListener("resize", bnCardsLayout);
    bnCardsLayout();

    // Comparison Row - randomize images
    const comparisonRows = document.querySelectorAll(
      "[data-comparison-row-images-path]",
    );
    comparisonRows.forEach((row) => {
      const images = JSON.parse(row.dataset.comparisonRowImagesPath);
      const container = row;
      container.innerHTML = "";
      images.sort(() => 0.5 - Math.random());
      images.slice(0, Math.floor(Math.random() * 4) + 2).forEach((imgPath) => {
        const img = document.createElement("img");
        img.src = imgPath;
        img.alt = "Comparison Image";
        img.draggable = false;
        img.className = "max-h-12";
        container.appendChild(img);
      });
    });

    // Testimonial Videos - play/pause on click
    const videoContainers = document.querySelectorAll(
      "[data-testimonial-video]",
    );
    videoContainers.forEach((container) => {
      const video = container.querySelector("video");
      const toggleBtn = container.querySelector("button");
      if (!video || !toggleBtn) return;

      toggleBtn.addEventListener("click", () => {
        if (video.paused) {
          toggleBtn.setAttribute("aria-label", "Pause Video");
          toggleBtn.style.opacity = "0";
          video.play();
        } else {
          toggleBtn.setAttribute("aria-label", "Play Video");
          toggleBtn.classList.add("bg-dark/40");
          toggleBtn.style.opacity = "1";
          video.pause();
        }
      });
    });

    // Floating header: glass state, hide/show, mobile menu, and active section pill
    const header = document.querySelector(".header");
    const navToggle = document.getElementById("nav-toggle");
    const navMenu = document.getElementById("nav-menu");

    if (navToggle instanceof HTMLInputElement) {
      document.querySelectorAll("#nav-menu a[href^='/#']").forEach((link) => {
        link.addEventListener("click", () => {
          navToggle.checked = false;
          navToggle.dispatchEvent(new Event("change"));
        });
      });

      document.addEventListener("keydown", (event) => {
        if (event.key === "Escape") {
          navToggle.checked = false;
        }
      });
    }

    if (header instanceof HTMLElement) {
      let lastScrollY = window.scrollY;
      const updateHeader = () => {
        header.classList.toggle("scrolled", window.scrollY > 24);

        if (navToggle instanceof HTMLInputElement && navToggle.checked) {
          header.classList.remove("hide");
          lastScrollY = window.scrollY;
          return;
        }

        if (window.scrollY > 200) {
          header.classList.toggle("hide", window.scrollY > lastScrollY);
        } else {
          header.classList.remove("hide");
        }
        lastScrollY = window.scrollY;
      };

      window.addEventListener("scroll", updateHeader, { passive: true });
      updateHeader();

      const links = Array.from(document.querySelectorAll("[data-nav-link]"));
      const pill = navMenu?.querySelector(".nav-active-pill");

      const movePill = (link) => {
        if (!(pill instanceof HTMLElement) || !(link instanceof HTMLElement)) return;
        if (window.innerWidth < 1024) {
          pill.style.opacity = "0";
          return;
        }
        const navRect = navMenu.getBoundingClientRect();
        const linkRect = link.getBoundingClientRect();
        pill.style.width = `${linkRect.width}px`;
        pill.style.transform = `translateX(${linkRect.left - navRect.left - 5}px)`;
        pill.style.opacity = "1";
      };

      const setActiveLink = (link) => {
        links.forEach((item) => item.classList.toggle("active", item === link));
        movePill(link);
      };

      const sections = links
        .map((link) => document.querySelector(link.getAttribute("href").split("/").pop()))
        .filter(Boolean);

      if (sections.length) {
        const observer = new IntersectionObserver((entries) => {
          const visible = entries
            .filter((entry) => entry.isIntersecting)
            .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
          if (!visible) return;
          const activeLink = links.find((link) => link.getAttribute("href").endsWith(`#${visible.target.id}`));
          if (activeLink) setActiveLink(activeLink);
        }, { rootMargin: "-20% 0px -55% 0px", threshold: [0.05, 0.25, 0.5] });

        sections.forEach((section) => observer.observe(section));
        if (links[0]) setActiveLink(links[0]);
      }

      links.forEach((link) => link.addEventListener("click", () => setActiveLink(link)));
      window.addEventListener("resize", () => {
        const active = links.find((link) => link.classList.contains("active")) || links[0];
        if (active) movePill(active);
      });
    }
  }

  // Run immediately — scripts are at end of body, DOM is ready
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
