// drone-survey.js — BuildSphere3D Drone-Assisted Land Surveying & 3D House Module
// Compatible with Three.js r128, OrbitControls, and Leaflet 1.9.x

(() => {
  const FT_TO_M = 0.3048;

  // Shared Module State
  const state = {
    lat: 17.3297, // Default: Kalaburagi, Karnataka
    lng: 76.8343,
    widthFt: 40,
    depthFt: 60,
    elevationM: 458.2,
    slopeDeg: 1.8,
    surveying: false,
    surveyProgress: 0,
    battery: 100,
    altitude: 0,
    speed: 0,
    heatmapOn: false,
    cutawayOn: false,
    autoOrbit: false,
    showPlannedGhost: true,
    uploadedTextures: [],
    activeTextureUrl: null,
    houseGenerated: false,
    houseSpecs: {
      floors: 2,
      beds: 3,
      baths: 2,
      kitchen: 1,
      hall: 1,
      study: 1,
      parking: 1,
      style: "modern"
    }
  };

  // Leaflet references
  let map = null;
  let plotLayer = null;
  let flightLineLayer = null;
  let droneMapMarker = null;
  let drawingPolygon = false;
  let polyPoints = [];
  let polyLayer = null;

  // Three.js references
  let scene, camera, renderer, controls;
  let droneGroup, scanBeam, rotors = [];
  let terrainGroup, boundaryGroup, houseGroup, ghostGroup, environmentGroup, flightPath3D;
  let flightWaypoints = [];
  let waypointIdx = 0;
  let waypointT = 0;

  // Gimbal camera preview
  let droneCam = null;

  function initModule() {
    if (!document.getElementById("drone-survey-module")) return;
    setupTabs();
    setupLeafletMap();
    setupThreeScene();
    setupEventListeners();
    updatePlotMetrics();
    buildTerrainAndEnvironment();
    buildFlightPath();
    animate();
  }

  // ==========================================================
  // 1. WORKFLOW TABS
  // ==========================================================
  function setupTabs() {
    const steps = document.querySelectorAll(".ds-step");
    steps.forEach((btn) => {
      btn.addEventListener("click", () => {
        const target = btn.getAttribute("data-ds-tab");
        steps.forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");

        document.querySelectorAll(".ds-tab-panel").forEach((p) => p.classList.remove("active"));
        const panel = document.getElementById(`ds-panel-${target}`);
        if (panel) panel.classList.add("active");

        if (target === "survey" && map) {
          setTimeout(() => map.invalidateSize(), 150);
        }
      });
    });
  }

  // ==========================================================
  // 2. LEAFLET + OPENSTREETMAP + POLYGON BOUNDARY DRAWING
  // ==========================================================
  function setupLeafletMap() {
    if (typeof L === "undefined") return;
    map = L.map("ds-leaflet-map").setView([state.lat, state.lng], 18);

    L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
      maxZoom: 20,
      attribution: "&copy; OpenStreetMap"
    }).addTo(map);

    drawPlotRectangleOnMap();

    map.on("click", (e) => {
      if (drawingPolygon) {
        polyPoints.push([e.latlng.lat, e.latlng.lng]);
        if (polyLayer) map.removeLayer(polyLayer);
        polyLayer = L.polygon(polyPoints, {
          color: "#38bdf8",
          fillColor: "#2563eb",
          fillOpacity: 0.28,
          weight: 2
        }).addTo(map);

        if (polyPoints.length >= 3) {
          estimateDimensionsFromPolygon(polyPoints);
        }
      } else {
        state.lat = e.latlng.lat;
        state.lng = e.latlng.lng;
        drawPlotRectangleOnMap();
        updateGPSReadout(state.lat, state.lng);
      }
    });
  }

  function drawPlotRectangleOnMap() {
    if (!map) return;
    if (plotLayer) map.removeLayer(plotLayer);
    if (flightLineLayer) map.removeLayer(flightLineLayer);
    if (droneMapMarker) map.removeLayer(droneMapMarker);

    const wM = state.widthFt * FT_TO_M;
    const dM = state.depthFt * FT_TO_M;
    const dLat = (dM / 2) / 111320;
    const dLng = (wM / 2) / (111320 * Math.cos((state.lat * Math.PI) / 180));

    const bounds = [
      [state.lat - dLat, state.lng - dLng],
      [state.lat + dLat, state.lng + dLng]
    ];

    plotLayer = L.rectangle(bounds, {
      color: "#38bdf8",
      weight: 2,
      fillColor: "#1d4ed8",
      fillOpacity: 0.22
    }).addTo(map);

    // Draw serpentine flight grid on Leaflet map
    const gridCoords = [];
    const strips = 5;
    for (let i = 0; i <= strips; i++) {
      const t = i / strips;
      const latLine = state.lat - dLat + t * (2 * dLat);
      if (i % 2 === 0) {
        gridCoords.push([latLine, state.lng - dLng], [latLine, state.lng + dLng]);
      } else {
        gridCoords.push([latLine, state.lng + dLng], [latLine, state.lng - dLng]);
      }
    }

    flightLineLayer = L.polyline(gridCoords, {
      color: "#34d399",
      weight: 1.5,
      dashArray: "4 4"
    }).addTo(map);

    droneMapMarker = L.circleMarker([state.lat, state.lng], {
      radius: 6,
      color: "#ffffff",
      fillColor: "#38bdf8",
      fillOpacity: 1
    }).addTo(map);
  }

  function estimateDimensionsFromPolygon(pts) {
    const lats = pts.map((p) => p[0]);
    const lngs = pts.map((p) => p[1]);
    const minLat = Math.min(...lats), maxLat = Math.max(...lats);
    const minLng = Math.min(...lngs), maxLng = Math.max(...lngs);

    state.lat = (minLat + maxLat) / 2;
    state.lng = (minLng + maxLng) / 2;

    const depthM = Math.max(5, (maxLat - minLat) * 111320);
    const widthM = Math.max(5, (maxLng - minLng) * 111320 * Math.cos((state.lat * Math.PI) / 180));

    state.widthFt = Math.min(300, Math.max(20, Math.round(widthM / FT_TO_M)));
    state.depthFt = Math.min(300, Math.max(20, Math.round(depthM / FT_TO_M)));

    document.getElementById("ds-width-ft").value = state.widthFt;
    document.getElementById("ds-depth-ft").value = state.depthFt;
    updatePlotMetrics();
    buildTerrainAndEnvironment();
    buildFlightPath();
  }

  async function searchLocation() {
    const q = document.getElementById("ds-search-input").value.trim();
    if (!q) return;
    try {
      const res = await fetch(
        `https://nominatim.openstreetmap.org/search?format=json&limit=1&q=${encodeURIComponent(q)}`
      );
      const data = await res.json();
      if (data && data.length > 0) {
        state.lat = parseFloat(data[0].lat);
        state.lng = parseFloat(data[0].lon);
        // Simulated elevation variation by latitude/longitude
        state.elevationM = Number((300 + Math.abs(Math.sin(state.lat * 10) * 320)).toFixed(1));
        state.slopeDeg = Number((0.8 + Math.abs(Math.cos(state.lng * 10) * 3.5)).toFixed(1));
        if (map) map.setView([state.lat, state.lng], 18);
        drawPlotRectangleOnMap();
        updatePlotMetrics();
        updateGPSReadout(state.lat, state.lng);
      } else {
        alert("Location not found on OpenStreetMap. Try a city or landmark name.");
      }
    } catch (err) {
      alert("Map search unavailable offline. Click directly on the map to select your plot.");
    }
  }

  // ==========================================================
  // 3. THREE.JS 3D SCENE & REALISTIC DRONE MODEL
  // ==========================================================
  function setupThreeScene() {
    const container = document.getElementById("ds-3d-container");
    if (!container || typeof THREE === "undefined") return;

    scene = new THREE.Scene();
    scene.background = new THREE.Color(0x0b1528);
    scene.fog = new THREE.FogExp2(0x0b1528, 0.0085);

    const w = container.clientWidth || 720;
    const h = container.clientHeight || 575;

    camera = new THREE.PerspectiveCamera(48, w / h, 0.1, 400);
    camera.position.set(22, 18, 24);

    // Downward Gimbal Camera attached to Drone
    droneCam = new THREE.PerspectiveCamera(58, 220 / 125, 0.1, 200);

    renderer = new THREE.WebGLRenderer({ antialias: true, preserveDrawingBuffer: true });
    renderer.setSize(w, h);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.shadowMap.enabled = true;
    container.innerHTML = "";
    container.appendChild(renderer.domElement);

    if (typeof THREE.OrbitControls !== "undefined") {
      controls = new THREE.OrbitControls(camera, renderer.domElement);
      controls.enableDamping = true;
      controls.dampingFactor = 0.07;
      controls.maxPolarAngle = Math.PI / 2 - 0.03;
      controls.target.set(0, 1.5, 0);
    }

    // Architectural Studio + Daylight Rig
    const hemi = new THREE.HemisphereLight(0xcbe5ff, 0x1e293b, 0.75);
    scene.add(hemi);

    const sun = new THREE.DirectionalLight(0xfff7ed, 1.15);
    sun.position.set(25, 38, 20);
    sun.castShadow = true;
    sun.shadow.mapSize.width = 1024;
    sun.shadow.mapSize.height = 1024;
    scene.add(sun);

    const fill = new THREE.DirectionalLight(0x60a5fa, 0.4);
    fill.position.set(-20, 15, -18);
    scene.add(fill);

    // Scene Groups
    terrainGroup = new THREE.Group();
    boundaryGroup = new THREE.Group();
    environmentGroup = new THREE.Group();
    houseGroup = new THREE.Group();
    ghostGroup = new THREE.Group();
    scene.add(terrainGroup, boundaryGroup, environmentGroup, houseGroup, ghostGroup);

    buildRealisticDrone();

    // Responsive Resize
    window.addEventListener("resize", () => {
      const nw = container.clientWidth || 720;
      const nh = container.clientHeight || 575;
      camera.aspect = nw / nh;
      camera.updateProjectionMatrix();
      renderer.setSize(nw, nh);
    });
  }

  function buildRealisticDrone() {
    droneGroup = new THREE.Group();
    rotors = [];

    const carbonMat = new THREE.MeshStandardMaterial({ color: 0x1e293b, metalness: 0.7, roughness: 0.3 });
    const bodyShellMat = new THREE.MeshStandardMaterial({ color: 0xe2e8f0, metalness: 0.35, roughness: 0.35 });
    const accentMat = new THREE.MeshStandardMaterial({ color: 0x38bdf8, emissive: 0x0284c7, emissiveIntensity: 0.6 });

    // Central Chassis + Top Aero Shell
    const core = new THREE.Mesh(new THREE.BoxGeometry(1.1, 0.28, 1.4), carbonMat);
    const shell = new THREE.Mesh(new THREE.BoxGeometry(0.95, 0.16, 1.2), bodyShellMat);
    shell.position.y = 0.2;
    droneGroup.add(core, shell);

    // Gimbal Camera Pod underneath
    const gimbal = new THREE.Mesh(new THREE.SphereGeometry(0.22, 16, 16), carbonMat);
    gimbal.position.set(0, -0.22, 0.35);
    const lens = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.09, 0.12, 16), accentMat);
    lens.rotation.x = Math.PI / 2;
    lens.position.set(0, -0.22, 0.54);
    droneGroup.add(gimbal, lens);

    // 4 Diagonal Arms + Motors + Spinning Rotors + Nav LEDs
    const armOffsets = [
      { x: 1.0, z: 1.0, led: 0x22c55e },
      { x: -1.0, z: 1.0, led: 0xef4444 },
      { x: 1.0, z: -1.0, led: 0x38bdf8 },
      { x: -1.0, z: -1.0, led: 0x38bdf8 }
    ];

    armOffsets.forEach((a) => {
      const arm = new THREE.Mesh(new THREE.BoxGeometry(1.5, 0.1, 0.14), carbonMat);
      arm.position.set(a.x * 0.5, 0.05, a.z * 0.5);
      arm.rotation.y = Math.atan2(a.x, a.z) + Math.PI / 2;
      droneGroup.add(arm);

      const motor = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.16, 0.2, 14), carbonMat);
      motor.position.set(a.x, 0.14, a.z);
      droneGroup.add(motor);

      const led = new THREE.Mesh(
        new THREE.SphereGeometry(0.06, 8, 8),
        new THREE.MeshBasicMaterial({ color: a.led })
      );
      led.position.set(a.x, 0.02, a.z);
      droneGroup.add(led);

      // Rotor Blade Assembly
      const rotorPivot = new THREE.Group();
      rotorPivot.position.set(a.x, 0.26, a.z);
      const blade1 = new THREE.Mesh(
        new THREE.BoxGeometry(1.15, 0.02, 0.09),
        new THREE.MeshStandardMaterial({ color: 0x94a3b8, transparent: true, opacity: 0.78 })
      );
      const blade2 = blade1.clone();
      blade2.rotation.y = Math.PI / 2;
      rotorPivot.add(blade1, blade2);
      droneGroup.add(rotorPivot);
      rotors.push(rotorPivot);
    });

    // Landing Skids
    [-0.55, 0.55].forEach((x) => {
      const skid = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.04, 1.3, 8), carbonMat);
      skid.rotation.x = Math.PI / 2;
      skid.position.set(x, -0.45, 0);
      droneGroup.add(skid);
    });

    // Translucent Photogrammetry Scanning Cone (Active during survey)
    const coneGeo = new THREE.ConeGeometry(4.5, 11, 4, 1, true);
    const coneMat = new THREE.MeshBasicMaterial({
      color: 0x38bdf8,
      transparent: true,
      opacity: 0.18,
      side: THREE.DoubleSide,
      wireframe: false
    });
    scanBeam = new THREE.Mesh(coneGeo, coneMat);
    scanBeam.position.y = -5.7;
    scanBeam.rotation.y = Math.PI / 4;
    scanBeam.visible = false;
    droneGroup.add(scanBeam);

    droneGroup.position.set(0, 12, 0);
    scene.add(droneGroup);
  }

  // ==========================================================
  // 4. 3D TERRAIN RECONSTRUCTION & SURROUNDING ENVIRONMENT
  // ==========================================================
  function buildTerrainAndEnvironment() {
    clearGroup(terrainGroup);
    clearGroup(boundaryGroup);
    clearGroup(environmentGroup);

    const plotW = state.widthFt * FT_TO_M;
    const plotD = state.depthFt * FT_TO_M;

    // Surrounding Ground Plane + Road
    const outerGround = new THREE.Mesh(
      new THREE.PlaneGeometry(110, 110),
      new THREE.MeshStandardMaterial({ color: 0x162235, roughness: 0.95 })
    );
    outerGround.rotation.x = -Math.PI / 2;
    outerGround.position.y = -0.05;
    environmentGroup.add(outerGround);

    // Subtle Architectural Grid
    const grid = new THREE.GridHelper(90, 45, 0x1e3a8a, 0x1e293b);
    grid.position.y = -0.02;
    environmentGroup.add(grid);

    // Front Access Road
    const road = new THREE.Mesh(
      new THREE.BoxGeometry(90, 0.08, 6.5),
      new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.85 })
    );
    road.position.set(0, 0.0, plotD / 2 + 5.5);
    environmentGroup.add(road);

    // Surrounding Context Buildings (Translucent Urban Massing)
    const ctxMat = new THREE.MeshStandardMaterial({
      color: 0x334155,
      transparent: true,
      opacity: 0.45,
      roughness: 0.8
    });
    const neighbors = [
      { x: -(plotW / 2 + 9), z: 0, w: 9, h: 7, d: 11 },
      { x: plotW / 2 + 9, z: -2, w: 8, h: 9.5, d: 10 },
      { x: -6, z: -(plotD / 2 + 10), w: 10, h: 6, d: 8 },
      { x: 9, z: -(plotD / 2 + 10), w: 9, h: 8, d: 9 }
    ];
    neighbors.forEach((n) => {
      const m = new THREE.Mesh(new THREE.BoxGeometry(n.w, n.h, n.d), ctxMat);
      m.position.set(n.x, n.h / 2, n.z);
      environmentGroup.add(m);
    });

    // Reconstructed Surveyed Land Mesh (Photogrammetry-inspired displaced surface)
    const segs = 28;
    const terrainGeo = new THREE.PlaneGeometry(plotW, plotD, segs, segs);
    const pos = terrainGeo.attributes.position;
    const colors = [];
    const slopeFactor = Math.tan((state.slopeDeg * Math.PI) / 180);

    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i);
      const y = pos.getY(i);
      // Gentle simulated terrain undulation + slope
      const microRelief =
        Math.sin(x * 0.35) * Math.cos(y * 0.35) * 0.22 + (y / plotD) * (plotD * slopeFactor * 0.35);
      pos.setZ(i, microRelief);

      // Elevation heatmap vertex colors (blue low -> green mid -> amber high)
      const normH = Math.min(1, Math.max(0, (microRelief + 0.6) / 1.4));
      const c = new THREE.Color();
      c.setHSL(0.62 - normH * 0.52, 0.8, 0.5);
      colors.push(c.r, c.g, c.b);
    }

    terrainGeo.setAttribute("color", new THREE.Float32BufferAttribute(colors, 3));
    terrainGeo.computeVertexNormals();

    let terrainMat;
    if (state.heatmapOn) {
      terrainMat = new THREE.MeshStandardMaterial({
        vertexColors: true,
        roughness: 0.7,
        wireframe: false
      });
    } else if (state.activeTextureUrl) {
      const tex = new THREE.TextureLoader().load(state.activeTextureUrl);
      terrainMat = new THREE.MeshStandardMaterial({ map: tex, roughness: 0.85 });
    } else {
      terrainMat = new THREE.MeshStandardMaterial({ color: 0x3f6212, roughness: 0.9 });
    }

    const terrainMesh = new THREE.Mesh(terrainGeo, terrainMat);
    terrainMesh.rotation.x = -Math.PI / 2;
    terrainMesh.position.y = 0.08;
    terrainMesh.receiveShadow = true;
    terrainGroup.add(terrainMesh);

    // Glowing Surveyed Land Boundary Perimeter & Corner Stakes
    const hw = plotW / 2, hd = plotD / 2;
    const borderPts = [
      new THREE.Vector3(-hw, 0.35, -hd),
      new THREE.Vector3(hw, 0.35, -hd),
      new THREE.Vector3(hw, 0.35, hd),
      new THREE.Vector3(-hw, 0.35, hd),
      new THREE.Vector3(-hw, 0.35, -hd)
    ];
    const borderLine = new THREE.Line(
      new THREE.BufferGeometry().setFromPoints(borderPts),
      new THREE.LineBasicMaterial({ color: 0x38bdf8 })
    );
    boundaryGroup.add(borderLine);

    const stakeGeo = new THREE.CylinderGeometry(0.12, 0.12, 1.1, 8);
    const stakeMat = new THREE.MeshStandardMaterial({ color: 0xf59e0b, emissive: 0xb45309, emissiveIntensity: 0.4 });
    borderPts.slice(0, 4).forEach((p) => {
      const stake = new THREE.Mesh(stakeGeo, stakeMat);
      stake.position.set(p.x, 0.55, p.z);
      boundaryGroup.add(stake);
    });
  }

  function buildFlightPath() {
    if (flightPath3D) scene.remove(flightPath3D);

    const plotW = state.widthFt * FT_TO_M;
    const plotD = state.depthFt * FT_TO_M;
    const hw = plotW / 2;
    const hd = plotD / 2;
    const flyY = 12;

    flightWaypoints = [];
    const lanes = 5;
    for (let i = 0; i <= lanes; i++) {
      const z = -hd + (i / lanes) * plotD;
      if (i % 2 === 0) {
        flightWaypoints.push(new THREE.Vector3(-hw, flyY, z), new THREE.Vector3(hw, flyY, z));
      } else {
        flightWaypoints.push(new THREE.Vector3(hw, flyY, z), new THREE.Vector3(-hw, flyY, z));
      }
    }

    const pathGeo = new THREE.BufferGeometry().setFromPoints(flightWaypoints);
    const pathMat = new THREE.LineDashedMaterial({
      color: 0x34d399,
      dashSize: 0.7,
      gapSize: 0.4
    });
    flightPath3D = new THREE.Line(pathGeo, pathMat);
    flightPath3D.computeLineDistances();
    scene.add(flightPath3D);
  }

  // ==========================================================
  // 5. GENERATE REALISTIC 3D HOUSE ON SURVEYED LAND
  // ==========================================================
  function generateHouseOnPlot(stageOverride = null) {
    clearGroup(houseGroup);
    clearGroup(ghostGroup);

    // Read user specs
    state.houseSpecs = {
      floors: parseInt(document.getElementById("ds-house-floors").value, 10) || 2,
      beds: parseInt(document.getElementById("ds-house-beds").value, 10) || 3,
      baths: parseInt(document.getElementById("ds-house-baths").value, 10) || 2,
      kitchen: parseInt(document.getElementById("ds-house-kitchen").value, 10) || 1,
      hall: parseInt(document.getElementById("ds-house-hall").value, 10) || 1,
      study: parseInt(document.getElementById("ds-house-study").value, 10) || 1,
      parking: parseInt(document.getElementById("ds-house-parking").value, 10) || 1,
      style: document.getElementById("ds-house-style").value || "modern"
    };

    const plotW = state.widthFt * FT_TO_M;
    const plotD = state.depthFt * FT_TO_M;

    // Respect architectural setback inside surveyed land boundary
    const houseW = Math.max(5.5, plotW * 0.74);
    const houseD = Math.max(6.5, plotD * 0.68);
    const floorH = 3.2;

    const palettes = {
      modern: { wall: 0xf1f5f9, accent: 0x334155, trim: 0x0f172a },
      warm: { wall: 0xf5efe6, accent: 0x92400e, trim: 0x78350f },
      slate: { wall: 0x475569, accent: 0x1e293b, trim: 0x38bdf8 }
    };
    const pal = palettes[state.houseSpecs.style] || palettes.modern;

    const wallMat = new THREE.MeshStandardMaterial({
      color: pal.wall,
      roughness: 0.65,
      transparent: state.cutawayOn,
      opacity: state.cutawayOn ? 0.22 : 1.0,
      depthWrite: !state.cutawayOn
    });
    const accentMat = new THREE.MeshStandardMaterial({ color: pal.accent, roughness: 0.5 });
    const glassMat = new THREE.MeshStandardMaterial({
      color: 0x38bdf8,
      transparent: true,
      opacity: 0.45,
      metalness: 0.5,
      roughness: 0.1
    });

    // Determine how many floors to render if in Construction Monitoring Stage mode
    let builtFloors = state.houseSpecs.floors;
    let onlyFoundation = false;
    if (stageOverride === "foundation") {
      onlyFoundation = true;
      builtFloors = 0;
    } else if (stageOverride === "ground") {
      builtFloors = 1;
    } else if (stageOverride === "first") {
      builtFloors = Math.min(2, state.houseSpecs.floors);
    }

    // Foundation Plinth
    const plinth = new THREE.Mesh(
      new THREE.BoxGeometry(houseW + 0.6, 0.55, houseD + 0.6),
      new THREE.MeshStandardMaterial({ color: 0x64748b, roughness: 0.9 })
    );
    plinth.position.set(0, 0.35, -plotD * 0.05);
    plinth.castShadow = true;
    houseGroup.add(plinth);

    if (onlyFoundation) {
      // Steel Rebar Columns sticking out of foundation
      const colMat = new THREE.MeshStandardMaterial({ color: 0x94a3b8, metalness: 0.7 });
      [-houseW / 2 + 0.4, 0, houseW / 2 - 0.4].forEach((cx) => {
        [-houseD / 2 + 0.4, houseD / 2 - 0.4].forEach((cz) => {
          const col = new THREE.Mesh(new THREE.BoxGeometry(0.32, 2.2, 0.32), colMat);
          col.position.set(cx, 1.5, cz - plotD * 0.05);
          houseGroup.add(col);
        });
      });
    }

    // Build Floors
    for (let f = 0; f < builtFloors; f++) {
      const yBase = 0.62 + f * floorH;
      const zOff = -plotD * 0.05;

      // Floor Slab
      const slab = new THREE.Mesh(
        new THREE.BoxGeometry(houseW + 0.4, 0.24, houseD + 0.4),
        accentMat
      );
      slab.position.set(0, yBase + floorH, zOff);
      slab.castShadow = true;
      houseGroup.add(slab);

      // Exterior Shell
      const body = new THREE.Mesh(new THREE.BoxGeometry(houseW, floorH, houseD), wallMat);
      body.position.set(0, yBase + floorH / 2, zOff);
      body.castShadow = true;
      houseGroup.add(body);

      // Modern Architectural Windows & Facade Fins
      if (!state.cutawayOn) {
        const winFront = new THREE.Mesh(new THREE.BoxGeometry(houseW * 0.55, 1.5, 0.14), glassMat);
        winFront.position.set(houseW * 0.14, yBase + 1.7, zOff + houseD / 2 + 0.05);
        houseGroup.add(winFront);

        const verticalFin = new THREE.Mesh(new THREE.BoxGeometry(0.35, floorH, 0.5), accentMat);
        verticalFin.position.set(-houseW * 0.24, yBase + floorH / 2, zOff + houseD / 2 + 0.2);
        houseGroup.add(verticalFin);
      }

      // Upper Floor Balcony
      if (f > 0) {
        const balFloor = new THREE.Mesh(new THREE.BoxGeometry(houseW * 0.58, 0.18, 1.6), accentMat);
        balFloor.position.set(houseW * 0.12, yBase + 0.1, zOff + houseD / 2 + 0.8);
        const balGlass = new THREE.Mesh(new THREE.BoxGeometry(houseW * 0.58, 0.95, 0.08), glassMat);
        balGlass.position.set(houseW * 0.12, yBase + 0.6, zOff + houseD / 2 + 1.55);
        houseGroup.add(balFloor, balGlass);
      }

      // Ground Floor Entry Door + Covered Parking Bay
      if (f === 0) {
        const door = new THREE.Mesh(
          new THREE.BoxGeometry(1.3, 2.2, 0.18),
          new THREE.MeshStandardMaterial({ color: 0x78350f })
        );
        door.position.set(-houseW * 0.08, yBase + 1.1, zOff + houseD / 2 + 0.05);
        houseGroup.add(door);

        if (state.houseSpecs.parking === 1) {
          const canopy = new THREE.Mesh(new THREE.BoxGeometry(houseW * 0.42, 0.2, 3.6), accentMat);
          canopy.position.set(-houseW * 0.28, yBase + 2.7, zOff + houseD / 2 + 1.8);
          houseGroup.add(canopy);
        }
      }

      // Interior Partitions (Visible in Interior Cutaway Mode)
      if (state.cutawayOn) {
        const partMat = new THREE.MeshStandardMaterial({ color: 0x94a3b8 });
        const midWallX = new THREE.Mesh(new THREE.BoxGeometry(houseW - 0.4, floorH - 0.3, 0.15), partMat);
        midWallX.position.set(0, yBase + floorH / 2, zOff);
        const midWallZ = new THREE.Mesh(new THREE.BoxGeometry(0.15, floorH - 0.3, houseD - 0.4), partMat);
        midWallZ.position.set(0, yBase + floorH / 2, zOff);
        houseGroup.add(midWallX, midWallZ);

        // Warm Interior Room Lighting Accent
        const roomGlow = new THREE.PointLight(0xfde68a, 0.7, 12);
        roomGlow.position.set(0, yBase + 2.2, zOff);
        houseGroup.add(roomGlow);
      }
    }

    // Rooftop Parapet Wall & Solar Pergola (when fully built)
    if (!onlyFoundation && (!stageOverride || stageOverride === "completed")) {
      const topY = 0.62 + builtFloors * floorH;
      const zOff = -plotD * 0.05;
      const parapet = new THREE.Mesh(
        new THREE.BoxGeometry(houseW + 0.3, 0.75, houseD + 0.3),
        new THREE.MeshStandardMaterial({ color: pal.accent, wireframe: false })
      );
      parapet.position.set(0, topY + 0.38, zOff);
      houseGroup.add(parapet);
    }

    // Planned 3D Wireframe Ghost (for Construction Progress Comparison)
    if (stageOverride && state.showPlannedGhost) {
      const fullH = state.houseSpecs.floors * floorH;
      const ghostGeo = new THREE.BoxGeometry(houseW + 0.2, fullH, houseD + 0.2);
      const ghostMat = new THREE.MeshBasicMaterial({
        color: 0x38bdf8,
        wireframe: true,
        transparent: true,
        opacity: 0.45
      });
      const ghostBox = new THREE.Mesh(ghostGeo, ghostMat);
      ghostBox.position.set(0, 0.62 + fullH / 2, -plotD * 0.05);
      ghostGroup.add(ghostBox);
    }

    state.houseGenerated = true;
    updateCostEstimate();
  }

  function updateCostEstimate() {
    const plotSqFt = state.widthFt * state.depthFt;
    const builtUpSqFt = Math.round(plotSqFt * 0.68 * state.houseSpecs.floors);
    const civilCost = builtUpSqFt * 1450;
    const electricalCost = builtUpSqFt * 190;
    const plumbingCost = builtUpSqFt * 160 + state.houseSpecs.baths * 22000;
    const finishingCost = builtUpSqFt * 320 + state.houseSpecs.kitchen * 85000;
    const total = civilCost + electricalCost + plumbingCost + finishingCost;

    const fmt = (n) => "₹" + n.toLocaleString("en-IN");
    const box = document.getElementById("ds-cost-lines");
    if (box) {
      box.innerHTML = `
        <div><span>Est. Built-up Area (${state.houseSpecs.floors}F)</span><strong>${builtUpSqFt.toLocaleString()} sq.ft</strong></div>
        <div><span>Civil &amp; Structural Work</span><span>${fmt(civilCost)}</span></div>
        <div><span>Electrical &amp; Automation</span><span>${fmt(electricalCost)}</span></div>
        <div><span>Plumbing &amp; Sanitary (${state.houseSpecs.baths} Bath)</span><span>${fmt(plumbingCost)}</span></div>
        <div><span>Interiors, Kitchen &amp; Finish</span><span>${fmt(finishingCost)}</span></div>
        <div class="ds-cost-total"><span>Total Indicative Estimate</span><span>${fmt(total)}</span></div>
      `;
    }
  }

  // ==========================================================
  // 6. DRONE SURVEY SIMULATION, CAPTURE & PROGRESS MONITOR
  // ==========================================================
  function startSurvey() {
    if (state.surveying) return;
    state.surveying = true;
    state.surveyProgress = 0;
    waypointIdx = 0;
    waypointT = 0;
    scanBeam.visible = true;

    document.getElementById("ds-start-survey-btn").disabled = true;
    document.getElementById("ds-stop-survey-btn").disabled = false;
    const pill = document.getElementById("ds-status-pill");
    pill.textContent = "SIMULATED DRONE • SURVEYING";
    pill.className = "ds-pill ds-pill-active";
  }

  function stopSurvey(completed = false) {
    state.surveying = false;
    state.speed = 0;
    scanBeam.visible = false;

    document.getElementById("ds-start-survey-btn").disabled = false;
    document.getElementById("ds-stop-survey-btn").disabled = true;
    const pill = document.getElementById("ds-status-pill");
    pill.textContent = completed ? "SIMULATED DRONE • SURVEY COMPLETE" : "SIMULATED DRONE • PAUSED";
    pill.className = "ds-pill ds-pill-idle";
  }

  function captureAerialSnapshot(targetGalleryId = "ds-aerial-gallery") {
    const pipCanvas = document.getElementById("ds-drone-cam-canvas");
    if (!pipCanvas) return;
    const dataUrl = pipCanvas.toDataURL("image/jpeg", 0.85);
    addImageToGallery(dataUrl, `SIM-${new Date().toLocaleTimeString()}`, targetGalleryId);
  }

  function addImageToGallery(src, label, galleryId = "ds-aerial-gallery") {
    const gallery = document.getElementById(galleryId);
    if (!gallery) return;
    const empty = gallery.querySelector(".ds-empty-note");
    if (empty) empty.remove();

    state.uploadedTextures.push(src);
    state.activeTextureUrl = src;

    const item = document.createElement("div");
    item.className = "ds-thumb";
    item.title = "Click to project onto 3D land terrain";
    item.innerHTML = `<img src="${src}" alt="${label}" /><span>${label}</span>`;
    item.addEventListener("click", () => {
      state.activeTextureUrl = src;
      state.heatmapOn = false;
      buildTerrainAndEnvironment();
    });
    gallery.prepend(item);

    const countEl = document.getElementById("ds-img-count");
    if (countEl && galleryId === "ds-aerial-gallery") {
      countEl.textContent = String(state.uploadedTextures.length);
    }
  }

  function runConstructionComparison() {
    const stage = document.getElementById("ds-stage-select").value;
    const planned = Math.min(100, Math.max(0, parseInt(document.getElementById("ds-planned-pct").value, 10) || 0));
    const actual = Math.min(100, Math.max(0, parseInt(document.getElementById("ds-actual-pct").value, 10) || 0));
    const diff = actual - planned;

    document.getElementById("ds-lbl-planned").textContent = `${planned}%`;
    document.getElementById("ds-bar-planned").style.width = `${planned}%`;
    document.getElementById("ds-lbl-actual").textContent = `${actual}%`;
    document.getElementById("ds-bar-actual").style.width = `${actual}%`;

    const statusText =
      diff === 0
        ? "On Schedule (0% variance)"
        : diff > 0
        ? `Ahead of Schedule by +${diff}%`
        : `Behind Planned Schedule by ${Math.abs(diff)}%`;

    const stageLabels = {
      foundation: "Foundation & Plinth Stage",
      ground: "Ground Floor Structural Stage",
      first: "First Floor & Slab Stage",
      completed: "Completed House & Exterior Finishing"
    };

    document.getElementById("ds-monitor-diff").innerHTML = `
      <strong>Comparison Summary (Simulated/User Data):</strong><br/>
      • Active Visual Stage: <strong>${stageLabels[stage]}</strong><br/>
      • Schedule Status: <strong style="color:${diff < 0 ? "#fbbf24" : "#34d399"}">${statusText}</strong><br/>
      • 3D Overlay: Blue wireframe represents the planned full ${state.houseSpecs.floors}-floor house vs. solid geometry for current progress.
    `;

    generateHouseOnPlot(stage);
  }

  // ==========================================================
  // 7. EVENT LISTENERS & CAMERA PRESETS
  // ==========================================================
  function setupEventListeners() {
    document.getElementById("ds-search-btn").addEventListener("click", searchLocation);
    document.getElementById("ds-search-input").addEventListener("keydown", (e) => {
      if (e.key === "Enter") searchLocation();
    });

    // Polygon Drawing Toggle
    const drawBtn = document.getElementById("ds-draw-poly-btn");
    drawBtn.addEventListener("click", () => {
      drawingPolygon = !drawingPolygon;
      drawBtn.textContent = drawingPolygon ? "✓ Click Map Corners (Active)" : "Draw Boundary Polygon";
      drawBtn.classList.toggle("ds-btn-blue", drawingPolygon);
    });

    document.getElementById("ds-clear-poly-btn").addEventListener("click", () => {
      polyPoints = [];
      if (polyLayer && map) map.removeLayer(polyLayer);
      polyLayer = null;
      drawingPolygon = false;
      drawBtn.textContent = "Draw Boundary Polygon";
      drawBtn.classList.remove("ds-btn-blue");
    });

    // Plot Dimension Presets & Custom Apply
    document.querySelectorAll(".ds-chip").forEach((chip) => {
      chip.addEventListener("click", () => {
        document.getElementById("ds-width-ft").value = chip.dataset.w;
        document.getElementById("ds-depth-ft").value = chip.dataset.d;
        applyCustomDimensions();
      });
    });
    document.getElementById("ds-apply-dims-btn").addEventListener("click", applyCustomDimensions);

    // Drone Controls
    document.getElementById("ds-start-survey-btn").addEventListener("click", startSurvey);
    document.getElementById("ds-stop-survey-btn").addEventListener("click", () => stopSurvey(false));
    document.getElementById("ds-capture-img-btn").addEventListener("click", () => captureAerialSnapshot("ds-aerial-gallery"));

    // Upload Aerial Photos
    document.getElementById("ds-upload-images").addEventListener("change", (e) => {
      Array.from(e.target.files || []).forEach((file) => {
        const reader = new FileReader();
        reader.onload = (ev) => {
          addImageToGallery(ev.target.result, file.name, "ds-aerial-gallery");
          buildTerrainAndEnvironment();
        };
        reader.readAsDataURL(file);
      });
    });

    // 3D Terrain Reconstruction & Heatmap
    document.getElementById("ds-reconstruct-btn").addEventListener("click", () => {
      state.heatmapOn = false;
      buildTerrainAndEnvironment();
      setCameraPreset("aerial");
    });

    document.getElementById("ds-toggle-heatmap-btn").addEventListener("click", () => {
      state.heatmapOn = !state.heatmapOn;
      buildTerrainAndEnvironment();
    });

    // Generate 3D House on Surveyed Land
    document.getElementById("ds-generate-house-btn").addEventListener("click", () => {
      generateHouseOnPlot(null);
      setCameraPreset("aerial");
    });

    // Construction Monitoring Controls
    document.getElementById("ds-apply-monitor-btn").addEventListener("click", runConstructionComparison);
    document.getElementById("ds-stage-select").addEventListener("change", () => {
      const defaults = { foundation: 25, ground: 50, first: 75, completed: 100 };
      document.getElementById("ds-actual-pct").value = defaults[document.getElementById("ds-stage-select").value];
      runConstructionComparison();
    });
    document.getElementById("ds-toggle-ghost-btn").addEventListener("click", () => {
      state.showPlannedGhost = !state.showPlannedGhost;
      runConstructionComparison();
    });
    document.getElementById("ds-capture-monitor-btn").addEventListener("click", () => {
      captureAerialSnapshot("ds-monitor-gallery");
    });
    document.getElementById("ds-monitor-upload").addEventListener("change", (e) => {
      Array.from(e.target.files || []).forEach((file) => {
        const reader = new FileReader();
        reader.onload = (ev) => addImageToGallery(ev.target.result, file.name, "ds-monitor-gallery");
        reader.readAsDataURL(file);
      });
    });

    // Camera Perspective Buttons
    document.getElementById("ds-cam-aerial").addEventListener("click", () => setCameraPreset("aerial"));
    document.getElementById("ds-cam-ground").addEventListener("click", () => setCameraPreset("ground"));
    document.getElementById("ds-cam-interior").addEventListener("click", () => setCameraPreset("interior"));
    document.getElementById("ds-cam-360").addEventListener("click", () => setCameraPreset("orbit"));
  }

  function applyCustomDimensions() {
    state.widthFt = Math.min(300, Math.max(15, parseInt(document.getElementById("ds-width-ft").value, 10) || 40));
    state.depthFt = Math.min(300, Math.max(15, parseInt(document.getElementById("ds-depth-ft").value, 10) || 60));
    updatePlotMetrics();
    drawPlotRectangleOnMap();
    buildTerrainAndEnvironment();
    buildFlightPath();
    if (state.houseGenerated) generateHouseOnPlot(null);
  }

  function setCameraPreset(mode) {
    document.querySelectorAll(".ds-cam-btn").forEach((b) => b.classList.remove("active"));
    state.autoOrbit = false;
    state.cutawayOn = false;

    if (mode === "aerial") {
      document.getElementById("ds-cam-aerial").classList.add("active");
      camera.position.set(22, 19, 24);
      controls.target.set(0, 2, 0);
    } else if (mode === "ground") {
      document.getElementById("ds-cam-ground").classList.add("active");
      camera.position.set(0, 2.1, (state.depthFt * FT_TO_M) / 2 + 8);
      controls.target.set(0, 2.5, 0);
    } else if (mode === "interior") {
      document.getElementById("ds-cam-interior").classList.add("active");
      state.cutawayOn = true;
      camera.position.set(12, 11, 14);
      controls.target.set(0, 2.5, 0);
    } else if (mode === "orbit") {
      document.getElementById("ds-cam-360").classList.add("active");
      state.autoOrbit = true;
    }

    if (state.houseGenerated) generateHouseOnPlot(null);
  }

  function updatePlotMetrics() {
    const sqft = state.widthFt * state.depthFt;
    const sqm = (sqft * 0.092903).toFixed(1);
    const perim = 2 * (state.widthFt + state.depthFt);

    document.getElementById("ds-area-sqft").textContent = `${sqft.toLocaleString()} sq.ft`;
    document.getElementById("ds-area-sqm").textContent = `${sqm} sq.m`;
    document.getElementById("ds-elev").textContent = `${state.elevationM} m`;
    document.getElementById("ds-slope").textContent = `${state.slopeDeg}° (${state.slopeDeg < 3 ? "Flat" : "Mild Slope"})`;
    document.getElementById("ds-perimeter").textContent = `${perim} ft`;
    document.getElementById("ds-linked-plot").textContent = `${state.widthFt} × ${state.depthFt} ft (${sqft.toLocaleString()} sq.ft)`;
  }

  function updateGPSReadout(lat, lng) {
    document.getElementById("ds-gps").textContent = `${lat.toFixed(5)}, ${lng.toFixed(5)}`;
  }

  function clearGroup(grp) {
    while (grp.children.length > 0) {
      grp.remove(grp.children[0]);
    }
  }

  // ==========================================================
  // 8. ANIMATION LOOP (DRONE FLIGHT, ROTORS & GIMBAL CAM)
  // ==========================================================
  function animate() {
    requestAnimationFrame(animate);

    // Spin 4 Drone Rotors
    const rotorSpeed = state.surveying ? 0.55 : 0.12;
    rotors.forEach((r, idx) => {
      r.rotation.y += idx % 2 === 0 ? rotorSpeed : -rotorSpeed;
    });

    // Animate Simulated Drone Along Flight Grid
    if (state.surveying && flightWaypoints.length > 1) {
      const from = flightWaypoints[waypointIdx];
      const to = flightWaypoints[waypointIdx + 1];
      waypointT += 0.015;

      if (waypointT >= 1) {
        waypointT = 0;
        waypointIdx++;
        if (waypointIdx >= flightWaypoints.length - 1) {
          state.surveyProgress = 100;
          document.getElementById("ds-progress-bar").style.width = "100%";
          document.getElementById("ds-progress-text").textContent = "100% (Complete)";
          stopSurvey(true);
          return;
        }
      }

      droneGroup.position.lerpVectors(from, to, waypointT);
      droneGroup.lookAt(to.x, droneGroup.position.y, to.z);

      state.surveyProgress = Math.round(((waypointIdx + waypointT) / (flightWaypoints.length - 1)) * 100);
      state.altitude = 12 + Math.sin(Date.now() * 0.004) * 0.25;
      state.speed = 4.6;
      state.battery = Math.max(15, 100 - state.surveyProgress * 0.22);

      // Update Live Telemetry DOM
      document.getElementById("ds-alt").textContent = `${state.altitude.toFixed(1)} m`;
      document.getElementById("ds-spd").textContent = `${state.speed.toFixed(1)} m/s`;
      document.getElementById("ds-bat").textContent = `${Math.round(state.battery)}%`;
      document.getElementById("ds-progress-bar").style.width = `${state.surveyProgress}%`;
      document.getElementById("ds-progress-text").textContent = `${state.surveyProgress}% (WP ${waypointIdx + 1}/${flightWaypoints.length})`;

      // Sync Simulated Drone Marker on Leaflet Map
      const simLat = state.lat - droneGroup.position.z / 111320;
      const simLng = state.lng + droneGroup.position.x / (111320 * Math.cos((state.lat * Math.PI) / 180));
      updateGPSReadout(simLat, simLng);
      if (droneMapMarker) droneMapMarker.setLatLng([simLat, simLng]);
    } else if (droneGroup) {
      // Gentle hover idle
      droneGroup.position.y = 12 + Math.sin(Date.now() * 0.0025) * 0.25;
      document.getElementById("ds-alt").textContent = `${droneGroup.position.y.toFixed(1)} m`;
      document.getElementById("ds-spd").textContent = "0.0 m/s";
    }

    if (state.autoOrbit && controls) {
      controls.autoRotate = true;
      controls.autoRotateSpeed = 1.6;
    } else if (controls) {
      controls.autoRotate = false;
    }

    if (controls) controls.update();
    if (renderer && scene && camera) {
      renderer.render(scene, camera);
      renderDroneGimbalPreview();
    }
  }

  // Draws Simulated Downward Drone Gimbal Camera Feed into PiP Canvas
  function renderDroneGimbalPreview() {
    const pip = document.getElementById("ds-drone-cam-canvas");
    if (!pip || !droneGroup || !droneCam) return;
    const ctx = pip.getContext("2d");

    // Position gimbal camera directly underneath drone looking down at the land
    droneCam.position.set(droneGroup.position.x, droneGroup.position.y - 0.6, droneGroup.position.z);
    droneCam.lookAt(droneGroup.position.x, 0, droneGroup.position.z);

    // Lightweight HUD overlay rendered on top of main WebGL frame snapshot
    ctx.drawImage(renderer.domElement, 0, 0, pip.width, pip.height);
    ctx.fillStyle = "rgba(2, 6, 23, 0.22)";
    ctx.fillRect(0, 0, pip.width, pip.height);

    // Camera gridlines + telemetry watermark
    ctx.strokeStyle = "rgba(56, 189, 248, 0.35)";
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(pip.width / 3, 0); ctx.lineTo(pip.width / 3, pip.height);
    ctx.moveTo((2 * pip.width) / 3, 0); ctx.lineTo((2 * pip.width) / 3, pip.height);
    ctx.moveTo(0, pip.height / 2); ctx.lineTo(pip.width, pip.height / 2);
    ctx.stroke();

    ctx.fillStyle = "#38bdf8";
    ctx.font = "10px monospace";
    ctx.fillText(`ALT ${state.altitude.toFixed(1)}m  ${state.surveying ? "SCANNING" : "HOVER"}`, 6, pip.height - 6);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initModule);
  } else {
    initModule();
  }
})();