// ============================================================================
// BUILDSPHERE 3D — PROFESSIONAL ARCHITECTURAL 3D BUILDING GENERATOR (THREE.JS)
// Non-stacked asymmetric massing, procedural textures, louvers, pools & LEDs
// ============================================================================

const ProfessionalBuilder = (() => {
  // 1. Procedural Canvas Textures (Zero external image dependencies)
  function createProceduralTexture(type) {
    const canvas = document.createElement("canvas");
    canvas.width = 512;
    canvas.height = 512;
    const ctx = canvas.getContext("2d");

    if (type === "wood") {
      ctx.fillStyle = "#8b5a2b";
      ctx.fillRect(0, 0, 512, 512);
      for (let y = 0; y < 512; y += 16) {
        ctx.fillStyle = y % 32 === 0 ? "#7a4b20" : "#9c6633";
        ctx.fillRect(0, y, 512, 14);
        ctx.fillStyle = "#3e220c";
        ctx.fillRect(0, y + 14, 512, 2);
      }
    } else if (type === "stone") {
      ctx.fillStyle = "#cfc8bc";
      ctx.fillRect(0, 0, 512, 512);
      const rows = 8, cols = 4;
      const rh = 512 / rows, cw = 512 / cols;
      for (let r = 0; r < rows; r++) {
        const offset = (r % 2) * (cw / 2);
        for (let c = -1; c <= cols; c++) {
          const shade = 195 + ((r * 7 + c * 13) % 25);
          ctx.fillStyle = `rgb(${shade}, ${shade - 6}, ${shade - 16})`;
          ctx.fillRect(c * cw + offset + 2, r * rh + 2, cw - 4, rh - 4);
        }
      }
    } else {
      // Architectural smooth concrete / stucco
      ctx.fillStyle = "#f1f5f9";
      ctx.fillRect(0, 0, 512, 512);
      for (let i = 0; i < 4000; i++) {
        const v = 232 + Math.floor(Math.random() * 18);
        ctx.fillStyle = `rgb(${v},${v},${v + 2})`;
        ctx.fillRect(Math.random() * 512, Math.random() * 512, 2, 2);
      }
    }

    const tex = new THREE.CanvasTexture(canvas);
    tex.wrapS = THREE.RepeatWrapping;
    tex.wrapT = THREE.RepeatWrapping;
    tex.repeat.set(2, 2);
    return tex;
  }

  function createMaterials(customWallColor = "#f4f4f0") {
    const wallTex = createProceduralTexture("concrete");
    const woodTex = createProceduralTexture("wood");
    const stoneTex = createProceduralTexture("stone");

    return {
      wall: new THREE.MeshStandardMaterial({
        color: customWallColor,
        map: wallTex,
        roughness: 0.65,
        metalness: 0.05
      }),
      stone: new THREE.MeshStandardMaterial({
        map: stoneTex,
        roughness: 0.82,
        metalness: 0.05
      }),
      wood: new THREE.MeshStandardMaterial({
        map: woodTex,
        roughness: 0.55,
        metalness: 0.08
      }),
      darkMetal: new THREE.MeshStandardMaterial({
        color: "#1e293b",
        roughness: 0.35,
        metalness: 0.8
      }),
      roof: new THREE.MeshStandardMaterial({
        color: "#334155",
        roughness: 0.5,
        metalness: 0.4
      }),
      glass: new THREE.MeshStandardMaterial({
        color: "#7dd3fc",
        roughness: 0.08,
        metalness: 0.85,
        transparent: true,
        opacity: 0.42
      }),
      ledStrip: new THREE.MeshStandardMaterial({
        color: "#fef08a",
        emissive: "#f59e0b",
        emissiveIntensity: 1.8,
        roughness: 0.2
      }),
      water: new THREE.MeshStandardMaterial({
        color: "#06b6d4",
        emissive: "#0e7490",
        emissiveIntensity: 0.35,
        roughness: 0.1,
        metalness: 0.6,
        transparent: true,
        opacity: 0.85
      }),
      foliage: new THREE.MeshStandardMaterial({
        color: "#15803d",
        roughness: 0.85
      }),
      solar: new THREE.MeshStandardMaterial({
        color: "#1e3a8a",
        roughness: 0.2,
        metalness: 0.85
      })
    };
  }

  // Helper to create tagged meshes with shadows enabled
  function makeBox(w, h, d, mat, x, y, z, partType = "trim") {
    const mesh = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat);
    mesh.position.set(x, y, z);
    mesh.castShadow = partType !== "glass" && partType !== "water";
    mesh.receiveShadow = true;
    mesh.userData.partType = partType;
    return mesh;
  }

  // Architectural add-ons: Vertical Louver Screen, Glass Balustrade, Lap Pool, Solar Pergola
  function addVerticalLouvers(group, width, height, count, mat, x, y, z) {
    const step = width / Math.max(1, count);
    for (let i = 0; i <= count; i++) {
      const lx = x - width / 2 + i * step;
      const fin = makeBox(0.08, height, 0.28, mat, lx, y, z, "trim");
      fin.rotation.y = Math.PI / 7; // Angled sun-shading brise-soleil
      group.add(fin);
    }
  }

  function addGlassBalustrade(group, w, d, mats, x, y, z) {
    const railH = 0.95;
    // Front & side glass panels + top steel handrail
    group.add(makeBox(w, railH, 0.05, mats.glass, x, y + railH / 2, z + d / 2, "glass"));
    group.add(makeBox(w + 0.06, 0.06, 0.08, mats.darkMetal, x, y + railH, z + d / 2, "trim"));
    group.add(makeBox(0.05, railH, d, mats.glass, x - w / 2, y + railH / 2, z, "glass"));
    group.add(makeBox(0.05, railH, d, mats.glass, x + w / 2, y + railH / 2, z, "glass"));
  }

  function addInfinityPoolAndPlanters(group, plotW, plotD, mats) {
    const poolW = plotW * 0.44;
    const poolD = plotD * 0.22;
    const pz = plotD * 0.34;
    const px = -plotW * 0.16;

    // Coping border + glowing turquoise water
    group.add(makeBox(poolW + 0.4, 0.22, poolD + 0.4, mats.stone, px, 0.11, pz, "trim"));
    group.add(makeBox(poolW, 0.24, poolD, mats.water, px, 0.12, pz, "water"));

    // Modern stepped planter box + hedges on opposite side
    const planterX = plotW * 0.26;
    group.add(makeBox(plotW * 0.28, 0.45, poolD * 0.85, mats.stone, planterX, 0.225, pz, "trim"));
    group.add(makeBox(plotW * 0.24, 0.55, poolD * 0.65, mats.foliage, planterX, 0.65, pz, "landscape"));
  }

  function addSolarPergola(group, w, d, mats, x, y, z) {
    const beamCount = 5;
    for (let i = 0; i < beamCount; i++) {
      const bz = z - d / 2 + (i * d) / (beamCount - 1);
      group.add(makeBox(w, 0.14, 0.16, mats.darkMetal, x, y, bz, "trim"));
    }
    // Tilted monocrystalline solar panels on pergola
    const panel = makeBox(w * 0.82, 0.07, d * 0.72, mats.solar, x, y + 0.22, z, "solar");
    panel.rotation.x = 0.22;
    group.add(panel);
  }

  // ==========================================================================
  // 5 NON-REPETITIVE ARCHITECTURAL ARCHETYPES
  // ==========================================================================

  // 1. CANTILEVERED MODERNIST GALLERY VILLA
  function buildCantileverVilla(group, bw, bd, floors, fh, mats) {
    // Ground L-shaped stone core (recessed back so upper floor dramatically cantilevers)
    const coreW = bw * 0.62;
    const coreD = bd * 0.72;
    group.add(makeBox(coreW, fh, coreD, mats.stone, -bw * 0.15, fh / 2, -bd * 0.1, "wall"));

    // Double-height glass living atrium on right wing
    const atriumH = fh * Math.min(2, floors);
    group.add(makeBox(bw * 0.36, atriumH, bd * 0.58, mats.glass, bw * 0.31, atriumH / 2, -bd * 0.05, "glass"));
    addVerticalLouvers(group, bw * 0.34, atriumH, 6, mats.wood, bw * 0.31, atriumH / 2, bd * 0.25);

    // Dramatic Upper Cantilevered Volume (projects 2.2m forward over pool/deck)
    const upperLevel = Math.max(2, floors);
    const upperH = fh * (upperLevel - 1);
    const upperY = fh + upperH / 2;
    const cantD = bd * 0.86;
    group.add(makeBox(bw * 0.74, upperH, cantD, mats.wall, -bw * 0.08, upperY, bd * 0.08, "wall"));

    // Warm recessed LED strip under the cantilever overhang
    group.add(makeBox(bw * 0.7, 0.08, 0.12, mats.ledStrip, -bw * 0.08, fh - 0.04, bd * 0.48, "trim"));

    // Slender black steel pilotis columns supporting the cantilever tip
    const colH = fh;
    group.add(makeBox(0.22, colH, 0.22, mats.darkMetal, -bw * 0.4, colH / 2, bd * 0.46, "trim"));
    group.add(makeBox(0.22, colH, 0.22, mats.darkMetal, bw * 0.24, colH / 2, bd * 0.46, "trim"));

    // Floating flat roof slab with deep fascia & rooftop solar pergola
    const topY = fh * upperLevel;
    group.add(makeBox(bw * 1.06, 0.32, bd * 0.96, mats.roof, 0, topY + 0.16, bd * 0.04, "roof"));
    addSolarPergola(group, bw * 0.5, bd * 0.4, mats, -bw * 0.1, topY + 0.65, -bd * 0.05);
  }

  // 2. DOUBLE-HEIGHT GLASS ATRIUM & BUTTERFLY ROOF RESIDENCE
  function buildDoubleHeightAtrium(group, bw, bd, floors, fh, mats) {
    const totalH = fh * Math.max(2, floors);

    // Left solid stone tower wing
    group.add(makeBox(bw * 0.32, totalH, bd * 0.85, mats.stone, -bw * 0.34, totalH / 2, 0, "wall"));

    // Right staggered stucco & wood wing
    group.add(makeBox(bw * 0.34, totalH * 0.88, bd * 0.78, mats.wall, bw * 0.33, (totalH * 0.88) / 2, -bd * 0.04, "wall"));
    group.add(makeBox(bw * 0.36, 0.25, bd * 0.82, mats.wood, bw * 0.33, totalH * 0.5, -bd * 0.04, "trim"));

    // Central Double-Height Structural Glass Atrium + Exposed Steel Mullions
    const centerW = bw * 0.36;
    group.add(makeBox(centerW, totalH * 0.95, bd * 0.72, mats.glass, 0, (totalH * 0.95) / 2, 0.05, "glass"));
    for (let m = -1; m <= 1; m++) {
      group.add(makeBox(0.12, totalH * 0.95, 0.18, mats.darkMetal, m * (centerW * 0.35), (totalH * 0.95) / 2, bd * 0.36, "trim"));
    }
    // Interior floating mezzanine bridge visible through glass
    group.add(makeBox(centerW * 0.95, 0.24, bd * 0.35, mats.wood, 0, fh, -bd * 0.1, "trim"));

    // Sculptural Butterfly (V-Shaped Sloped) Architectural Roof
    const wingL = makeBox(bw * 0.56, 0.26, bd * 0.96, mats.roof, -bw * 0.26, totalH + 0.45, 0, "roof");
    wingL.rotation.z = -0.14;
    const wingR = makeBox(bw * 0.56, 0.26, bd * 0.96, mats.roof, bw * 0.26, totalH + 0.45, 0, "roof");
    wingR.rotation.z = 0.14;
    group.add(wingL, wingR);
  }

  // 3. STEPPED ZIGGURAT SKY-TERRACE MANSION
  function buildSteppedTerrace(group, bw, bd, floors, fh, mats) {
    const levels = Math.max(2, floors);
    for (let i = 0; i < levels; i++) {
      // Each floor steps back in depth and shifts laterally—never a vertical box stack
      const scaleW = 1 - i * 0.14;
      const scaleD = 1 - i * 0.2;
      const w = bw * scaleW;
      const d = bd * scaleD;
      const xOffset = (i % 2 === 0 ? -1 : 1) * (bw * 0.06 * i);
      const zOffset = -bd * 0.1 * i;
      const yCenter = i * fh + fh / 2;

      const mat = i === 0 ? mats.stone : mats.wall;
      group.add(makeBox(w, fh, d, mat, xOffset, yCenter, zOffset, "wall"));

      // Teak terrace deck & glass balustrade on every stepped roof setback
      const deckY = (i + 1) * fh;
      group.add(makeBox(w + 0.4, 0.22, d + 0.5, mats.wood, xOffset, deckY + 0.11, zOffset + 0.15, "roof"));
      if (i < levels - 1) {
        addGlassBalustrade(group, w + 0.2, d + 0.3, mats, xOffset, deckY + 0.22, zOffset + 0.15);
        // Green sky-garden planter on terrace edge
        group.add(makeBox(w * 0.45, 0.42, 0.45, mats.foliage, xOffset - w * 0.2, deckY + 0.42, zOffset + d * 0.48, "landscape"));
      } else {
        addSolarPergola(group, w * 0.75, d * 0.65, mats, xOffset, deckY + 0.65, zOffset);
      }
    }
  }

  // 4. U-SHAPED COURTYARD & SKY-BRIDGE PAVILION
  function buildCourtyardPavilion(group, bw, bd, floors, fh, mats) {
    const totalH = fh * Math.max(2, floors);
    const wingW = bw * 0.3;

    // Left & Right enclosing pavilion wings
    group.add(makeBox(wingW, totalH, bd * 0.88, mats.wall, -bw * 0.35, totalH / 2, 0, "wall"));
    group.add(makeBox(wingW, totalH * 0.9, bd * 0.88, mats.stone, bw * 0.35, (totalH * 0.9) / 2, 0, "wall"));

    // Rear glass gallery connecting the two wings
    group.add(makeBox(bw * 0.42, totalH * 0.85, bd * 0.28, mats.glass, 0, (totalH * 0.85) / 2, -bd * 0.3, "glass"));

    // Floating Upper Sky-Bridge spanning across the front open courtyard
    const bridgeY = fh + fh * 0.45;
    group.add(makeBox(bw * 0.44, fh * 0.78, bd * 0.24, mats.wood, 0, bridgeY, bd * 0.22, "wall"));
    group.add(makeBox(bw * 0.42, 0.08, 0.1, mats.ledStrip, 0, fh + 0.08, bd * 0.32, "trim"));

    // Asymmetrical overhanging flat roofs
    group.add(makeBox(wingW * 1.18, 0.28, bd * 0.94, mats.roof, -bw * 0.35, totalH + 0.14, 0, "roof"));
    group.add(makeBox(wingW * 1.18, 0.28, bd * 0.94, mats.roof, bw * 0.35, totalH * 0.9 + 0.14, 0, "roof"));
  }

  // 5. BRISE-SOLEIL FIN & PODIUM CONTEMPORARY
  function buildParametricFinTower(group, bw, bd, floors, fh, mats) {
    // Wide dark-stone ground podium + cantilevered car portico
    group.add(makeBox(bw * 0.96, fh, bd * 0.84, mats.stone, 0, fh / 2, -bd * 0.04, "wall"));
    group.add(makeBox(bw * 0.44, 0.24, bd * 0.45, mats.darkMetal, -bw * 0.32, fh * 0.88, bd * 0.36, "trim"));

    // Offset sculptural upper tower wrapped in rhythmic vertical fins
    const upperFloors = Math.max(1, floors - 1);
    const upperH = fh * upperFloors;
    const upperY = fh + upperH / 2;
    group.add(makeBox(bw * 0.68, upperH, bd * 0.68, mats.wall, bw * 0.1, upperY, -bd * 0.06, "wall"));
    addVerticalLouvers(group, bw * 0.72, upperH * 0.96, 11, mats.wood, bw * 0.1, upperY, bd * 0.3);

    // Slanted monolithic architectural roof cap + solar array
    const roof = makeBox(bw * 0.82, 0.32, bd * 0.8, mats.roof, bw * 0.1, fh + upperH + 0.28, -bd * 0.04, "roof");
    roof.rotation.z = 0.08;
    group.add(roof);
    addSolarPergola(group, bw * 0.46, bd * 0.42, mats, bw * 0.1, fh + upperH + 0.72, -bd * 0.06);
  }

  // ==========================================================================
  // PUBLIC ENTRY FUNCTION
  // ==========================================================================
  function generate(styleId, options = {}) {
    const plotW = options.plotWidth || 12;
    const plotD = options.plotDepth || 15;
    const floors = Math.max(1, Math.min(4, options.floors || 2));
    const wallColor = options.wallColor || "#f4f4f0";

    const buildingGroup = new THREE.Group();
    buildingGroup.name = "ProfessionalBuilding_" + styleId;

    const mats = createMaterials(wallColor);
    const bw = plotW * 0.74; // Keep setbacks inside plot boundary
    const bd = plotD * 0.66;
    const fh = 3.1;          // 3.1m floor-to-floor architectural height

    // Plinth foundation pad
    buildingGroup.add(makeBox(bw * 1.04, 0.25, bd * 1.04, mats.darkMetal, 0, 0.125, -bd * 0.04, "trim"));

    switch (styleId) {
      case "cantilever-villa":
        buildCantileverVilla(buildingGroup, bw, bd, floors, fh, mats);
        break;
      case "double-height-atrium":
        buildDoubleHeightAtrium(buildingGroup, bw, bd, floors, fh, mats);
        break;
      case "stepped-terrace":
        buildSteppedTerrace(buildingGroup, bw, bd, floors, fh, mats);
        break;
      case "courtyard-pavilion":
        buildCourtyardPavilion(buildingGroup, bw, bd, floors, fh, mats);
        break;
      case "parametric-fin-tower":
      default:
        buildParametricFinTower(buildingGroup, bw, bd, floors, fh, mats);
        break;
    }

    // Add lap pool & landscaped planter bed in front setback
    addInfinityPoolAndPlanters(buildingGroup, plotW, plotD, mats);

    return buildingGroup;
  }

  return { generate };
})();