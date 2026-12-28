// mobile.js — Touch Enhancements, Bottom Sheet Drawer, Filter Toggles & Mobile FPP Pad

(() => {
  const isMobileScreen = () => window.innerWidth <= 900;

  function initMobileSupport() {
    setupMobileMapSheet();
    setupDatabaseFilterDrawers();
    setupMobileFPPControls();
    setupOrientationAndResizeSync();
  }

  // =========================================================================
  // 1. COLLAPSIBLE BOTTOM SHEET FOR e-KHATA & DRONE SCANNER ON MOBILE
  // =========================================================================
  function setupMobileMapSheet() {
    const hud = document.getElementById("drone-map-hud");
    if (!hud || document.getElementById("mob-sheet-toggle")) return;

    const handle = document.createElement("button");
    handle.id = "mob-sheet-toggle";
    handle.type = "button";
    handle.className = "mob-sheet-handle mob-only";
    handle.innerHTML = `
      <span style="display:flex;flex-direction:column;width:100%;">
        <span class="mob-sheet-pill"></span>
        <span style="display:flex;justify-content:space-between;align-items:center;width:100%;">
          <span><i class="fa-solid fa-file-shield"></i> e-Khata &amp; Drone Controls</span>
          <span id="mob-sheet-state">Tap to Minimize ▾</span>
        </span>
      </span>
    `;

    hud.prepend(handle);

    const stateLabel = document.getElementById("mob-sheet-state");
    handle.addEventListener("click", () => {
      const collapsed = hud.classList.toggle("mob-sheet-collapsed");
      if (stateLabel) {
        stateLabel.textContent = collapsed ? "Tap to Expand ▴" : "Tap to Minimize ▾";
      }
      setTimeout(() => window.dispatchEvent(new Event("resize")), 260);
    });

    // When an e-Khata record is verified on mobile, auto-expand the sheet so user sees the Ready button
    window.addEventListener("buildsphere:ekhata-result", () => {
      if (isMobileScreen()) {
        hud.classList.remove("mob-sheet-collapsed");
        if (stateLabel) stateLabel.textContent = "Tap to Minimize ▾";
      }
    });
  }

  // =========================================================================
  // 2. COLLAPSIBLE FILTER DRAWERS FOR CIVIL & ELECTRICAL DATABASES
  // =========================================================================
  function setupDatabaseFilterDrawers() {
    addDrawerToggle("#civil-view .civil-main-content", "#civil-view .civil-sidebar", "civil-mob-filter-btn", "Civil Categories & Brand Filters");
    addDrawerToggle("#electrical-view .elec-main-content", "#electrical-view .elec-sidebar", "elec-mob-filter-btn", "Electrical Divisions & Brand Filters");
  }

  function addDrawerToggle(mainSelector, sidebarSelector, btnId, label) {
    const main = document.querySelector(mainSelector);
    const sidebar = document.querySelector(sidebarSelector);
    if (!main || !sidebar || document.getElementById(btnId)) return;

    const btn = document.createElement("button");
    btn.id = btnId;
    btn.type = "button";
    btn.className = "mob-filter-toggle-btn mob-only";
    btn.innerHTML = `<span><i class="fa-solid fa-sliders"></i> ${label}</span><span class="mob-ft-arrow">Show ▾</span>`;

    btn.addEventListener("click", () => {
      const open = sidebar.classList.toggle("mob-drawer-open");
      const arrow = btn.querySelector(".mob-ft-arrow");
      if (arrow) arrow.textContent = open ? "Hide ▴" : "Show ▾";
    });

    // Auto-close mobile filter drawer after tapping any category or preset button
    sidebar.querySelectorAll("button").forEach((catBtn) => {
      catBtn.addEventListener("click", () => {
        if (isMobileScreen()) {
          sidebar.classList.remove("mob-drawer-open");
          const arrow = btn.querySelector(".mob-ft-arrow");
          if (arrow) arrow.textContent = "Show ▾";
        }
      });
    });

    main.prepend(btn);
  }

  // =========================================================================
  // 3. MOBILE TOUCH D-PAD FOR FPP WALKTHROUGH (DISPATCHES W/A/S/D KEYS)
  // =========================================================================
  function setupMobileFPPControls() {
    const workspace = document.getElementById("workspace-view");
    const fppBanner = document.getElementById("fpp-banner");
    if (!workspace || !fppBanner || document.getElementById("mob-fpp-pad")) return;

    const pad = document.createElement("div");
    pad.id = "mob-fpp-pad";
    pad.className = "mob-fpp-pad mob-hidden";
    pad.innerHTML = `
      <div></div>
      <button type="button" class="mob-fpp-btn" data-key="w" data-code="KeyW">▲</button>
      <div></div>
      <button type="button" class="mob-fpp-btn" data-key="a" data-code="KeyA">◀</button>
      <button type="button" class="mob-fpp-btn" data-key="s" data-code="KeyS">▼</button>
      <button type="button" class="mob-fpp-btn" data-key="d" data-code="KeyD">▶</button>
    `;
    workspace.appendChild(pad);

    const triggerKey = (type, key, code) => {
      window.dispatchEvent(new KeyboardEvent(type, { key, code, bubbles: true }));
      document.dispatchEvent(new KeyboardEvent(type, { key, code, bubbles: true }));
    };

    pad.querySelectorAll(".mob-fpp-btn").forEach((btn) => {
      const key = btn.dataset.key;
      const code = btn.dataset.code;

      const startMove = (e) => {
        e.preventDefault();
        triggerKey("keydown", key, code);
      };
      const stopMove = (e) => {
        e.preventDefault();
        triggerKey("keyup", key, code);
      };

      btn.addEventListener("touchstart", startMove, { passive: false });
      btn.addEventListener("touchend", stopMove, { passive: false });
      btn.addEventListener("touchcancel", stopMove, { passive: false });
      btn.addEventListener("mousedown", startMove);
      btn.addEventListener("mouseup", stopMove);
      btn.addEventListener("mouseleave", stopMove);
    });

    // Show touch D-pad automatically whenever FPP banner becomes visible on mobile
    const observer = new MutationObserver(() => {
      const fppActive = !fppBanner.classList.contains("hidden");
      pad.classList.toggle("mob-hidden", !(fppActive && isMobileScreen()));
    });
    observer.observe(fppBanner, { attributes: true, attributeFilter: ["class"] });
  }

  // =========================================================================
  // 4. AUTO-RESIZE THREE.JS & LEAFLET ON MOBILE ROTATION / VIEW SWITCH
  // =========================================================================
  function setupOrientationAndResizeSync() {
    const syncViewport = () => {
      setTimeout(() => {
        window.dispatchEvent(new Event("resize"));
      }, 200);
    };

    window.addEventListener("orientationchange", syncViewport);

    // Ensure WebGL canvas & Leaflet resize cleanly whenever entering Workspace on mobile
    const launchBtn = document.getElementById("btn-mode-realworld");
    if (launchBtn) {
      launchBtn.addEventListener("click", syncViewport);
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initMobileSupport);
  } else {
    initMobileSupport();
  }
})();
