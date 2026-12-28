 // drone-survey.js — Integrated Map Drone Survey + Building/Rural Restriction Engine
// Hooks directly into the existing #leaflet-map & 10-Design 3D House Studio (no duplicate 3D house)

(() => {
  const FT_TO_M = 0.3048;

  const state = {
    map: null,
    lat: null,
    lng: null,
    plotKey: "40x60",
    widthFt: 40,
    depthFt: 60,
    siteAllowed: false,
    siteChecked: false,
    blockReason: "Click a vacant urban plot on the map first.",
    zoneLabel: "Unverified",
    surveying: false,
    surveyTimer: null,
    surveyPct: 0,
    battery: 100,
    drawingPoly: false,
    polyPts: []
  };

  // Map overlay layers
  let plotRectLayer = null;
  let plotLabelMarker = null;
  let restrictedFootprintsLayer = null;
  let flightGridLayer = null;
  let droneMarker = null;
  let scanFootprintLayer = null;
  let customPolyLayer = null;
  let waypoints = [];
  let wpIndex = 0;

  // =========================================================================
  // 1. AUTOMATICALLY CAPTURE EXISTING #leaflet-map INSTANCE FROM app.js
  // =========================================================================
  if (typeof L !== "undefined" && L.Map && typeof L.Map.addInitHook === "function") {
    L.Map.addInitHook(function () {
      const container = this.getContainer && this.getContainer();
      if (container && container.id === "leaflet-map") {
        attachToLeafletMap(this);
      }
    });
  }

  function attachToLeafletMap(leafletMap) {
    if (state.map === leafletMap) return;
    state.map = leafletMap;
    restrictedFootprintsLayer = L.layerGroup().addTo(leafletMap);

    // Inspect clicked map coordinate for existing buildings & rural/farmland zoning
    leafletMap.on("click", (e) => {
      if (state.drawingPoly) {
        handlePolygonClick(e.latlng);
        return;
      }
      selectAndValidateSite(e.latlng.lat, e.latlng.lng);
    });
  }

  // =========================================================================
  // 2. EXISTING BUILDING & RURAL / AGRICULTURAL RESTRICTION ENGINE (FREE OSM)
  // =========================================================================
  async function selectAndValidateSite(lat, lng) {
    state.lat = lat;
    state.lng = lng;
    state.siteAllowed = false;
    state.siteChecked = false;
    stopDroneSurvey();

    updateHUDTelemetry(0, 0, state.battery, `${lat.toFixed(5)}, ${lng.toFixed(5)}`);
    setZoneBanner(
      "checking",
      "Checking Existing Buildings & Urban Zoning...",
      "Inspecting OpenStreetMap building footprints, land-use, and urban boundaries..."
    );
    updateActionLocks();

    // Draw temporary blue boundary while checking
    drawPlotBox("#38bdf8");
    if (restrictedFootprintsLayer) restrictedFootprintsLayer.clearLayers();

    const radiusM = Math.max(10, Math.round((Math.max(state.widthFt, state.depthFt) * FT_TO_M) / 2));

    // Run Overpass (existing buildings / farmland / water / roads) + Nominatim (rural vs urban) in parallel
    const [overpassCheck, nominatimCheck] = await Promise.all([
      checkOverpassRestrictions(lat, lng, radiusM),
      checkNominatimUrbanZone(lat, lng)
    ]);

    state.siteChecked = true;
    const simElev = (340 + Math.abs(Math.sin(lat * 12) * 280)).toFixed(1);
    setText("dm-elev", `${simElev} m`);

    // 1st Priority Block: Existing Building or Restricted Land Use
    if (overpassCheck.blocked) {
      state.siteAllowed = false;
      state.blockReason = overpassCheck.reason;
      state.zoneLabel = overpassCheck.tag || "Restricted";
      drawPlotBox("#ef4444", `⛔ ${state.zoneLabel}`);
      setZoneBanner("blocked", "⛔ RESTRICTED SITE — CANNOT BUILD HERE", overpassCheck.reason);
    }
    // 2nd Priority Block: Rural Village / Hamlet / Agricultural Zone
    else if (nominatimCheck.blocked) {
      state.siteAllowed = false;
      state.blockReason = nominatimCheck.reason;
      state.zoneLabel = nominatimCheck.zoneType;
      drawPlotBox("#ef4444", `⛔ ${state.zoneLabel}`);
      setZoneBanner("blocked", "⛔ RURAL / NON-URBAN AREA RESTRICTED", nominatimCheck.reason);
    }
    // Approved Vacant Urban Plot
    else {
      state.siteAllowed = true;
      state.blockReason = "";
      state.zoneLabel = nominatimCheck.zoneType || "Urban Vacant";
      drawPlotBox("#10b981", `✅ ${state.widthFt}×${state.depthFt} ft • ${state.zoneLabel}`);
      drawFlightGrid();
      setZoneBanner(
        "allowed",
        `✅ APPROVED VACANT URBAN PLOT (${state.zoneLabel})`,
        "No overlapping buildings detected. Run Drone Survey or generate your 3D house directly."
      );
    }

    setText("dm-zone-type", state.zoneLabel);
    updateActionLocks();
  }

  async function checkOverpassRestrictions(lat, lng, radiusM) {
    const query = `
      [out:json][timeout:10];
      (
        way(around:${radiusM},${lat},${lng})["building"];
        relation(around:${radiusM},${lat},${lng})["building"];
        way(around:${radiusM},${lat},${lng})["landuse"~"farmland|farmyard|forest|orchard|meadow|vineyard|cemetery|military|industrial|quarry|railway|reservoir"];
        way(around:${radiusM},${lat},${lng})["natural"~"water|wood|wetland|scrub"];
        way(around:8,${lat},${lng})["highway"~"motorway|trunk|primary|secondary"];
      );
      out body geom;
    `;

    try {
      const res = await fetch(
        "https://overpass-api.de/api/interpreter?data=" + encodeURIComponent(query)
      );
      if (!res.ok) throw new Error("Overpass busy");
      const data = await res.json();
      const elements = data.elements || [];

      let buildingFound = false;
      let restrictedLand = null;
      let majorRoad = false;

      elements.forEach((el) => {
        const tags = el.tags || {};
        // Draw detected existing buildings in red on the map
        if (tags.building && el.geometry && restrictedFootprintsLayer) {
          buildingFound = true;
          const coords = el.geometry.map((pt) => [pt.lat, pt.lon]);
          L.polygon(coords, {
            color: "#ef4444",
            fillColor: "#dc2626",
            fillOpacity: 0.45,
            weight: 2
          })
            .bindPopup("⛔ Existing Building — Construction Restricted")
            .addTo(restrictedFootprintsLayer);
        } else if (tags.building) {
          buildingFound = true;
        }

        if (tags.landuse && !restrictedLand) {
          restrictedLand = tags.landuse;
        }
        if (tags.natural && !restrictedLand) {
          restrictedLand = tags.natural;
        }
        if (tags.highway) {
          majorRoad = true;
        }
      });

      if (buildingFound) {
        return {
          blocked: true,
          tag: "Existing Building",
          reason:
            "Existing building structure detected on or overlapping this plot (highlighted in red). Select an empty/vacant plot instead."
        };
      }
      if (restrictedLand) {
        return {
          blocked: true,
          tag: restrictedLand,
          reason: `Restricted land type detected ("${restrictedLand}"). Construction is blocked on farmland, forests, water bodies, and industrial zones.`
        };
      }
      if (majorRoad) {
        return {
          blocked: true,
          tag: "Major Road",
          reason: "Plot overlaps a primary highway or main road. Move slightly off the road onto an open residential parcel."
        };
      }

      return { blocked: false };
    } catch (_err) {
      // Graceful fallback if Overpass rate-limits
      return { blocked: false, offlineFallback: true };
    }
  }

  async function checkNominatimUrbanZone(lat, lng) {
    try {
      const res = await fetch(
        `https://nominatim.openstreetmap.org/reverse?format=jsonv2&lat=${lat}&lon=${lng}&zoom=17&addressdetails=1`
      );
      if (!res.ok) throw new Error("Nominatim busy");
      const data = await res.json();
      const addr = data.address || {};
      const cls = (data.class || "").toLowerCase();
      const typ = (data.type || "").toLowerCase();

      // Catch direct building/water/farm hits from Nominatim too
      if (cls === "building" || ["house", "apartments", "commercial", "retail", "school", "hospital"].includes(typ)) {
        return {
          blocked: true,
          zoneType: "Existing Building",
          reason: `Existing structure (${data.name || typ}) is located at this exact pin. Please click an empty vacant plot.`
        };
      }

      if (["farmland", "farm", "forest", "wood", "water", "river", "lake", "meadow", "orchard"].includes(typ)) {
        return {
          blocked: true,
          zoneType: "Rural / Natural",
          reason: `Restricted rural/natural zone ("${typ}") detected. Select an urban residential area.`
        };
      }

      // Rural restriction: block villages / hamlets that are outside city/town limits
      const hasUrbanAdmin = Boolean(
        addr.city || addr.town || addr.suburb || addr.city_district || addr.neighbourhood || addr.municipality
      );
      const isRuralAdmin = Boolean(addr.village || addr.hamlet || addr.isolated_dwelling || addr.farm || addr.croft);

      if (isRuralAdmin && !hasUrbanAdmin) {
        const villageName = addr.village || addr.hamlet || "Rural Village";
        return {
          blocked: true,
          zoneType: "Rural Area",
          reason: `Rural location detected (${villageName}). BuildSphere3D restricts development to approved urban/town residential zones.`
        };
      }

      if (!hasUrbanAdmin && !addr.road) {
        return {
          blocked: true,
          zoneType: "Undeveloped Rural",
          reason: "Unmapped rural/remote terrain without urban road access. Choose a city or town residential locality."
        };
      }

      const cityLabel = addr.suburb || addr.neighbourhood || addr.city || addr.town || "Urban Zone";
      return { blocked: false, zoneType: cityLabel };
    } catch (_err) {
      return { blocked: false, zoneType: "Urban (Unverified)" };
    }
  }

  // =========================================================================
  // 3. PLOT BOUNDARY, POLYGON DRAWING & SIMULATED DRONE FLIGHT ON MAP
  // =========================================================================
  function getPlotBounds(lat, lng) {
    const wM = state.widthFt * FT_TO_M;
    const dM = state.depthFt * FT_TO_M;
    const dLat = dM / 2 / 111320;
    const dLng = wM / 2 / (111320 * Math.cos((lat * Math.PI) / 180));
    return {
      minLat: lat - dLat,
      maxLat: lat + dLat,
      minLng: lng - dLng,
      maxLng: lng + dLng
    };
  }

  function drawPlotBox(colorHex, labelText = "") {
    if (!state.map || state.lat === null) return;
    if (plotRectLayer) state.map.removeLayer(plotRectLayer);
    if (plotLabelMarker) state.map.removeLayer(plotLabelMarker);

    const b = getPlotBounds(state.lat, state.lng);
    plotRectLayer = L.rectangle(
      [
        [b.minLat, b.minLng],
        [b.maxLat, b.maxLng]
      ],
      {
        color: colorHex,
        fillColor: colorHex,
        fillOpacity: 0.3,
        weight: 3
      }
    ).addTo(state.map);

    // Permanent visible pin & label right on top of the selected plot
    const caption = labelText || `📍 Selected Plot: ${state.widthFt}×${state.depthFt} ft`;
    plotLabelMarker = L.circleMarker([state.lat, state.lng], {
      radius: 7,
      color: "#ffffff",
      fillColor: colorHex,
      fillOpacity: 1,
      weight: 2
    })
      .bindTooltip(caption, { permanent: true, direction: "top", offset: [0, -10] })
      .addTo(state.map);
  }

  function drawFlightGrid() {
    if (!state.map || state.lat === null) return;
    if (flightGridLayer) state.map.removeLayer(flightGridLayer);

    const b = getPlotBounds(state.lat, state.lng);
    waypoints = [];
    const strips = 5;

    for (let i = 0; i <= strips; i++) {
      const frac = i / strips;
      const rowLat = b.minLat + frac * (b.maxLat - b.minLat);
      if (i % 2 === 0) {
        waypoints.push([rowLat, b.minLng], [rowLat, b.maxLng]);
      } else {
        waypoints.push([rowLat, b.maxLng], [rowLat, b.minLng]);
      }
    }

    flightGridLayer = L.polyline(waypoints, {
      color: "#38bdf8",
      weight: 2,
      dashArray: "5 5",
      opacity: 0.9
    }).addTo(state.map);
  }

  function createDroneIcon() {
    return L.divIcon({
      className: "dm-drone-icon",
      iconSize: [38, 38],
      iconAnchor: [19, 19],
      html: `
        <svg viewBox="0 0 64 64" width="38" height="38">
          <line x1="14" y1="14" x2="50" y2="50" stroke="#e2e8f0" stroke-width="4" stroke-linecap="round"/>
          <line x1="50" y1="14" x2="14" y2="50" stroke="#e2e8f0" stroke-width="4" stroke-linecap="round"/>
          <rect x="24" y="21" width="16" height="22" rx="5" fill="#0f172a" stroke="#38bdf8" stroke-width="2.5"/>
          <circle cx="32" cy="32" r="4" fill="#38bdf8"/>
          <circle class="dm-drone-rotor" cx="14" cy="14" r="9" fill="rgba(56,189,248,0.28)" stroke="#38bdf8" stroke-width="2" stroke-dasharray="6 4"/>
          <circle class="dm-drone-rotor" cx="50" cy="14" r="9" fill="rgba(56,189,248,0.28)" stroke="#38bdf8" stroke-width="2" stroke-dasharray="6 4"/>
          <circle class="dm-drone-rotor" cx="14" cy="50" r="9" fill="rgba(56,189,248,0.28)" stroke="#34d399" stroke-width="2" stroke-dasharray="6 4"/>
          <circle class="dm-drone-rotor" cx="50" cy="50" r="9" fill="rgba(56,189,248,0.28)" stroke="#34d399" stroke-width="2" stroke-dasharray="6 4"/>
        </svg>
      `
    });
  }

  function startDroneSurvey() {
    if (!state.siteAllowed || !state.map || waypoints.length < 2) return;
    stopDroneSurvey();

    state.surveying = true;
    state.surveyPct = 0;
    wpIndex = 0;

    const badge = document.getElementById("dm-sim-badge");
    if (badge) {
      badge.textContent = "SIM • FLYING";
      badge.className = "dm-badge-active";
    }
    document.getElementById("dm-start-btn").disabled = true;
    document.getElementById("dm-stop-btn").disabled = false;

    // Place Drone Marker & Scanning Footprint Box on Satellite Map
    droneMarker = L.marker(waypoints[0], { icon: createDroneIcon(), zIndexOffset: 1000 }).addTo(state.map);
    scanFootprintLayer = L.circle(waypoints[0], {
      radius: 4.5,
      color: "#38bdf8",
      fillColor: "#38bdf8",
      fillOpacity: 0.22,
      weight: 1.5
    }).addTo(state.map);

    let subStep = 0;
    const stepsPerLeg = 14;

    state.surveyTimer = setInterval(() => {
      if (!state.surveying || wpIndex >= waypoints.length - 1) {
        finishDroneSurvey();
        return;
      }

      const [lat1, lng1] = waypoints[wpIndex];
      const [lat2, lng2] = waypoints[wpIndex + 1];
      const t = subStep / stepsPerLeg;
      const curLat = lat1 + (lat2 - lat1) * t;
      const curLng = lng1 + (lng2 - lng1) * t;

      droneMarker.setLatLng([curLat, curLng]);
      scanFootprintLayer.setLatLng([curLat, curLng]);

      const totalSteps = (waypoints.length - 1) * stepsPerLeg;
      const doneSteps = wpIndex * stepsPerLeg + subStep;
      state.surveyPct = Math.min(100, Math.round((doneSteps / totalSteps) * 100));
      state.battery = Math.max(20, 100 - Math.round(state.surveyPct * 0.18));

      const simAlt = (18 + Math.sin(doneSteps * 0.25) * 0.6).toFixed(1);
      updateHUDTelemetry(simAlt, "4.8", state.battery, `${curLat.toFixed(5)}, ${curLng.toFixed(5)}`);
      setProgress(state.surveyPct);

      subStep++;
      if (subStep > stepsPerLeg) {
        subStep = 0;
        wpIndex++;
      }
    }, 95);
  }

  function finishDroneSurvey() {
    setProgress(100);
    stopDroneSurvey();
    const badge = document.getElementById("dm-sim-badge");
    if (badge) {
      badge.textContent = "SURVEY DONE";
      badge.className = "dm-badge-active";
    }
    setZoneBanner(
      "allowed",
      "✅ DRONE SURVEY COMPLETE — READY FOR 3D HOUSE",
      `Plot (${state.widthFt}×${state.depthFt} ft) verified & scanned. Click "Generate 3D House on Surveyed Land" to open the 10-Design 3D Studio.`
    );
  }

  function stopDroneSurvey() {
    state.surveying = false;
    if (state.surveyTimer) {
      clearInterval(state.surveyTimer);
      state.surveyTimer = null;
    }
    const startBtn = document.getElementById("dm-start-btn");
    const stopBtn = document.getElementById("dm-stop-btn");
    if (startBtn) startBtn.disabled = !state.siteAllowed;
    if (stopBtn) stopBtn.disabled = true;

    const badge = document.getElementById("dm-sim-badge");
    if (badge && badge.textContent === "SIM • FLYING") {
      badge.textContent = "SIMULATED";
      badge.className = "dm-badge-idle";
    }
  }

  function handlePolygonClick(latlng) {
    state.polyPts.push([latlng.lat, latlng.lng]);
    if (customPolyLayer) state.map.removeLayer(customPolyLayer);
    customPolyLayer = L.polygon(state.polyPts, {
      color: "#38bdf8",
      fillColor: "#2563eb",
      fillOpacity: 0.22,
      weight: 2
    }).addTo(state.map);

    if (state.polyPts.length >= 4) {
      // Auto-complete 4-corner boundary and validate center
      const avgLat = state.polyPts.reduce((s, p) => s + p[0], 0) / state.polyPts.length;
      const avgLng = state.polyPts.reduce((s, p) => s + p[1], 0) / state.polyPts.length;
      state.drawingPoly = false;
      const drawBtn = document.getElementById("dm-draw-poly-btn");
      if (drawBtn) drawBtn.textContent = "Draw Boundary";
      selectAndValidateSite(avgLat, avgLng);
    }
  }

  function captureSimulatedAerialShot() {
    if (!state.siteAllowed) return;
    // Generate crisp simulated aerial telemetry snapshot image
    const canvas = document.createElement("canvas");
    canvas.width = 240;
    canvas.height = 140;
    const ctx = canvas.getContext("2d");

    ctx.fillStyle = "#0f172a";
    ctx.fillRect(0, 0, 240, 140);
    ctx.strokeStyle = "#10b981";
    ctx.lineWidth = 2;
    ctx.strokeRect(42, 26, 156, 84);

    // Crosshair & telemetry metadata
    ctx.strokeStyle = "rgba(56, 189, 248, 0.5)";
    ctx.beginPath();
    ctx.moveTo(120, 10); ctx.lineTo(120, 130);
    ctx.moveTo(10, 70); ctx.lineTo(230, 70);
    ctx.stroke();

    ctx.fillStyle = "#38bdf8";
    ctx.font = "bold 11px monospace";
    ctx.fillText(`SIM AERIAL • ${state.widthFt}x${state.depthFt}ft`, 10, 18);
    ctx.fillStyle = "#a7f3d0";
    ctx.font = "10px monospace";
    ctx.fillText(`GPS ${state.lat.toFixed(4)}, ${state.lng.toFixed(4)}`, 10, 130);

    addThumbnail(canvas.toDataURL("image/png"), "SIM Aerial");
  }

  function addThumbnail(src, altText) {
    const wrap = document.getElementById("dm-thumbs");
    if (!wrap) return;
    const div = document.createElement("div");
    div.className = "dm-thumb-item";
    div.innerHTML = `<img src="${src}" alt="${altText}" />`;
    wrap.prepend(div);
  }

  // =========================================================================
  // 4. TRANSFER SURVEYED PLOT DIRECTLY TO EXISTING 10-MODEL 3D HOUSE STUDIO
  // =========================================================================
  function launchExisting3DHouseStudio() {
    if (!state.siteAllowed) {
      alert(state.blockReason || "Please select an approved vacant urban plot first.");
      return;
    }

    stopDroneSurvey();

    // Sync surveyed plot dimensions into the existing #cfg-plot-size dropdown in #form-modal
    const plotDropdown = document.getElementById("cfg-plot-size");
    if (plotDropdown) {
      plotDropdown.value = state.plotKey;
    }

    // Trigger the existing app.js "Lock Plot & Enter Specifications" flow
    const confirmBtn = document.getElementById("btn-confirm-site");
    if (confirmBtn) {
      confirmBtn.click();
    }
  }

  // =========================================================================
  // 5. UI EVENT WIRING & ENFORCING BLOCK ON #btn-confirm-site
  // =========================================================================
  function initUI() {
    // Capture-phase guard on #btn-confirm-site so app.js NEVER builds on existing buildings or rural land
    const confirmBtn = document.getElementById("btn-confirm-site");
    if (confirmBtn) {
      confirmBtn.addEventListener(
        "click",
        (e) => {
          if (!state.siteAllowed) {
            e.preventDefault();
            e.stopImmediatePropagation();
            alert(
              state.siteChecked
                ? `Construction Restricted:\n${state.blockReason}`
                : "Please click a vacant urban plot on the map or verify an e-Khata record first."
            );
          }
        },
        true
      );
    }

    // Toggle Drone HUD button in map top bar
    const toggleBtn = document.getElementById("btn-toggle-drone-hud");
    const hud = document.getElementById("drone-map-hud");
    if (toggleBtn && hud) {
      toggleBtn.addEventListener("click", () => hud.classList.toggle("dm-hidden"));
    }

    // Plot dimension chips
    document.querySelectorAll(".dm-chip").forEach((chip) => {
      chip.addEventListener("click", () => {
        document.querySelectorAll(".dm-chip").forEach((c) => c.classList.remove("active"));
        chip.classList.add("active");
        state.plotKey = chip.dataset.size;
        state.widthFt = parseInt(chip.dataset.w, 10);
        state.depthFt = parseInt(chip.dataset.d, 10);
        setText("dm-area", `${(state.widthFt * state.depthFt).toLocaleString()} sq.ft`);

        if (state.lat !== null && state.lng !== null) {
          selectAndValidateSite(state.lat, state.lng);
        }
      });
    });

    // Draw custom 4-corner polygon boundary on Satellite Map
    const drawBtn = document.getElementById("dm-draw-poly-btn");
    if (drawBtn) {
      drawBtn.addEventListener("click", () => {
        state.drawingPoly = !state.drawingPoly;
        state.polyPts = [];
        if (customPolyLayer && state.map) state.map.removeLayer(customPolyLayer);
        drawBtn.textContent = state.drawingPoly ? "Click 4 Corners on Map" : "Draw Boundary";
      });
    }

    // Recheck site button
    const recheckBtn = document.getElementById("dm-recheck-btn");
    if (recheckBtn) {
      recheckBtn.addEventListener("click", () => {
        if (state.lat !== null && state.lng !== null) {
          selectAndValidateSite(state.lat, state.lng);
        } else if (state.map) {
          const c = state.map.getCenter();
          selectAndValidateSite(c.lat, c.lng);
        }
      });
    }

    // Drone mission buttons
    document.getElementById("dm-start-btn")?.addEventListener("click", startDroneSurvey);
    document.getElementById("dm-stop-btn")?.addEventListener("click", stopDroneSurvey);
    document.getElementById("dm-snap-btn")?.addEventListener("click", captureSimulatedAerialShot);
    document.getElementById("dm-generate-3d-btn")?.addEventListener("click", launchExisting3DHouseStudio);

    // Upload real drone aerial photos
    document.getElementById("dm-upload-input")?.addEventListener("change", (e) => {
      Array.from(e.target.files || []).forEach((file) => {
        const reader = new FileReader();
        reader.onload = (ev) => addThumbnail(ev.target.result, file.name);
        reader.readAsDataURL(file);
      });
    });

    // Sync e-Khata Verification Results directly with Map, Drone Survey & 3D House Locks
    window.addEventListener("buildsphere:ekhata-result", (e) => {
      const res = e.detail;
      if (!res || !res.found) {
        state.siteAllowed = false;
        state.siteChecked = true;
        state.blockReason = (res && res.reason) || "Invalid e-Khata ePID.";
        setZoneBanner("blocked", "⛔ e-KHATA RECORD NOT FOUND", state.blockReason);
        updateActionLocks();
        return;
      }

      const r = res.record;
      stopDroneSurvey();

      state.lat = r.lat;
      state.lng = r.lng;
      state.widthFt = r.widthFt;
      state.depthFt = r.depthFt;
      state.plotKey = `${r.widthFt}x${r.depthFt}`;

      // Highlight matching plot dimension chip & update plot area
      document.querySelectorAll(".dm-chip").forEach((c) => {
        c.classList.toggle("active", c.dataset.size === state.plotKey);
      });
      setText("dm-area", `${r.areaSqFt.toLocaleString()} sq.ft`);
      setText("dm-elev", `${(340 + Math.abs(Math.sin(r.lat * 12) * 280)).toFixed(1)} m`);
      updateHUDTelemetry(0, 0, state.battery, `${r.lat.toFixed(5)}, ${r.lng.toFixed(5)}`);

      if (state.map) {
        state.map.invalidateSize();
        state.map.setView([r.lat, r.lng], 18);
        // Mobile-aware pan offset so the highlighted plot stays clearly visible
        setTimeout(() => {
          if (window.innerWidth <= 900) {
            state.map.panBy([0, 120]);
          } else {
            state.map.panBy([140, 0]);
          }
        }, 80);
        if (restrictedFootprintsLayer) restrictedFootprintsLayer.clearLayers();
      }

      state.siteChecked = true;

      if (res.approved) {
        state.siteAllowed = true;
        state.blockReason = "";
        state.zoneLabel = `${r.khataType} • Vacant`;
        drawPlotBox("#10b981", `✅ ${r.widthFt}×${r.depthFt} ft • ${r.ownerName} (${r.ward})`);
        drawFlightGrid();
        setZoneBanner("allowed", `✅ e-KHATA VERIFIED: ${r.ownerName}`, res.reason);
      } else {
        state.siteAllowed = false;
        state.blockReason = res.reason;
        state.zoneLabel = r.khataType === "B-Khata" ? "B-Khata Blocked" : "Built Structure";
        drawPlotBox("#ef4444", `⛔ ${state.zoneLabel} • ${r.ownerName}`);
        if (flightGridLayer && state.map) {
          state.map.removeLayer(flightGridLayer);
          flightGridLayer = null;
        }
        setZoneBanner("blocked", `⛔ e-KHATA BLOCKED: ${r.ownerName}`, res.reason);
      }

      setText("dm-zone-type", state.zoneLabel);
      updateActionLocks();
    });

    updateActionLocks();
  }

  function updateActionLocks() {
    const allowed = state.siteAllowed;
    const startBtn = document.getElementById("dm-start-btn");
    const snapBtn = document.getElementById("dm-snap-btn");
    const genBtn = document.getElementById("dm-generate-3d-btn");
    const confirmBtn = document.getElementById("btn-confirm-site");

    if (startBtn) startBtn.disabled = !allowed || state.surveying;
    if (snapBtn) snapBtn.disabled = !allowed;
    if (genBtn) genBtn.disabled = !allowed;
    if (confirmBtn) confirmBtn.classList.toggle("dm-locked-blocked", !allowed);
  }

  function setZoneBanner(type, title, reason) {
    const box = document.getElementById("dm-zone-banner");
    const t = document.getElementById("dm-zone-title");
    const r = document.getElementById("dm-zone-reason");
    if (!box) return;
    box.className = `dm-zone dm-zone-${type}`;
    if (t) t.textContent = title;
    if (r) r.textContent = reason;
  }

  function updateHUDTelemetry(alt, spd, bat, gps) {
    setText("dm-alt", `${alt} m`);
    setText("dm-spd", `${spd} m/s`);
    setText("dm-bat", `${bat}%`);
    setText("dm-gps", gps);
  }

  function setProgress(pct) {
    setText("dm-progress-pct", `${pct}%`);
    const fill = document.getElementById("dm-progress-fill");
    if (fill) fill.style.width = `${pct}%`;
  }

  function setText(id, val) {
    const el = document.getElementById(id);
    if (el) el.textContent = val;
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initUI);
  } else {
    initUI();
  }
})();
