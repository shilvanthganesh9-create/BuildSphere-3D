// ai-architect.js — Voice + AI 3D House & Interior Customizer (Three.js r128 compatible)

const AIArchitect = (() => {
  let targetScene = null;
  let houseGroup = null;
  let recognition = null;
  let isListening = false;

  // Live customizable blueprint state
  const houseConfig = {
    floors: 2, // 0 = Ground Floor, 1 = First Floor
    wallColor: 0xf5efe6, // Warm cream
    accentColor: 0x334155,
    roofStyle: "flat", // "flat" | "sloped" | "dome"
    balcony: true,
    porch: true,
    glassFacade: false,
    garden: true,
    compoundWall: false,
    cutaway: false, // true = X-ray walls so interior rooms are clearly visible
    roomsByFloor: {
      0: ["hall", "kitchen", "parking"],
      1: ["bedroom", "bedroom"]
    }
  };

  const COLOR_MAP = {
    white: 0xffffff,
    cream: 0xf5efe6,
    beige: 0xe8dcc8,
    grey: 0x94a3b8,
    gray: 0x94a3b8,
    dark: 0x334155,
    blue: 0x60a5fa,
    peach: 0xfdba74,
    yellow: 0xfde047,
    terracotta: 0xc2410c,
    brick: 0x9a3412,
    green: 0x86efac
  };

  // --- 1. Initialize & Hook into Your Existing Three.js Scene ---
  function init(scene) {
    targetScene = scene;
    setupUIEvents();
    setupSpeechRecognition();
    rebuild3DHouse();
    addChatMessage(
      "ai",
      'Hi! Tap the mic or type what you want. Example: "In first floor add a small god temple, hall and kitchen, make exterior cream with sloped roof and balcony."'
    );
  }

  // --- 2. Speech-to-Text (Microphone via Browser Web Speech API) ---
  function setupSpeechRecognition() {
    const SpeechRec = window.SpeechRecognition || window.webkitSpeechRecognition;
    const micBtn = document.getElementById("ai-mic-btn");
    if (!SpeechRec) {
      if (micBtn) micBtn.title = "Voice not supported in this browser (use Edge or Chrome)";
      return;
    }

    recognition = new SpeechRec();
    recognition.lang = "en-IN";
    recognition.interimResults = false;
    recognition.continuous = false;

    recognition.onstart = () => {
      isListening = true;
      micBtn.classList.add("listening");
      document.getElementById("ai-status").textContent = "Listening... speak your design";
    };

    recognition.onresult = (event) => {
      const transcript = event.results[0][0].transcript;
      document.getElementById("ai-prompt-input").value = transcript;
      handleUserPrompt(transcript);
    };

    recognition.onerror = (event) => {
      document.getElementById("ai-status").textContent = "Mic error: " + event.error;
    };

    recognition.onend = () => {
      isListening = false;
      micBtn.classList.remove("listening");
      document.getElementById("ai-status").textContent = "Ready";
    };
  }

  function setupUIEvents() {
    const sendBtn = document.getElementById("ai-send-btn");
    const input = document.getElementById("ai-prompt-input");
    const micBtn = document.getElementById("ai-mic-btn");
    const cutawayBtn = document.getElementById("ai-cutaway-btn");

    if (sendBtn && input) {
      sendBtn.addEventListener("click", () => {
        if (input.value.trim()) {
          handleUserPrompt(input.value.trim());
          input.value = "";
        }
      });
      input.addEventListener("keydown", (e) => {
        if (e.key === "Enter" && input.value.trim()) {
          handleUserPrompt(input.value.trim());
          input.value = "";
        }
      });
    }

    if (micBtn) {
      micBtn.addEventListener("click", () => {
        if (!recognition) {
          addChatMessage("ai", "Microphone requires Chrome or Edge over HTTPS / localhost.");
          return;
        }
        if (isListening) recognition.stop();
        else recognition.start();
      });
    }

    if (cutawayBtn) {
      cutawayBtn.addEventListener("click", () => {
        houseConfig.cutaway = !houseConfig.cutaway;
        cutawayBtn.textContent = houseConfig.cutaway ? "Show Exterior Walls" : "See Inside Rooms";
        rebuild3DHouse();
      });
    }
  }

  // --- 3. AI Intent Parser (Turns User Desires into 3D Changes) ---
  function handleUserPrompt(rawText) {
    addChatMessage("user", rawText);
    const text = rawText.toLowerCase();
    const changes = [];

    // Floor count
    if (text.includes("3 floor") || text.includes("three floor")) {
      houseConfig.floors = 3;
      changes.push("3 floors");
    } else if (text.includes("2 floor") || text.includes("two floor") || text.includes("duplex")) {
      houseConfig.floors = 2;
      changes.push("2 floors");
    } else if (text.includes("1 floor") || text.includes("single floor")) {
      houseConfig.floors = 1;
      changes.push("1 floor");
    }

    // Target floor for room placement (Indian standard: Ground = 0, First = 1, Second = 2)
    let targetFloor = 0;
    if (text.includes("first floor") || text.includes("1st floor")) {
      targetFloor = 1;
      if (houseConfig.floors < 2) houseConfig.floors = 2;
    } else if (text.includes("second floor") || text.includes("2nd floor")) {
      targetFloor = 2;
      if (houseConfig.floors < 3) houseConfig.floors = 3;
    } else if (text.includes("ground floor")) {
      targetFloor = 0;
    }

    // Detect requested rooms
    const detectedRooms = [];
    if (text.match(/temple|pooja|puja|god|mandir/)) detectedRooms.push("pooja");
    if (text.match(/hall|living/)) detectedRooms.push("hall");
    if (text.includes("kitchen")) detectedRooms.push("kitchen");
    if (text.match(/bedroom|bed room/)) detectedRooms.push("bedroom");
    if (text.match(/bathroom|washroom|toilet/)) detectedRooms.push("bathroom");
    if (text.match(/parking|garage/)) detectedRooms.push("parking");

    if (detectedRooms.length > 0) {
      if (text.includes("remove") || text.includes("delete")) {
        const current = houseConfig.roomsByFloor[targetFloor] || [];
        houseConfig.roomsByFloor[targetFloor] = current.filter((r) => !detectedRooms.includes(r));
        changes.push(`removed ${detectedRooms.join(", ")} from floor ${targetFloor}`);
      } else {
        // Replace that floor's layout if user lists multiple rooms, or append if single room
        if (detectedRooms.length >= 2 || text.includes("only")) {
          houseConfig.roomsByFloor[targetFloor] = detectedRooms;
        } else {
          houseConfig.roomsByFloor[targetFloor] = houseConfig.roomsByFloor[targetFloor] || [];
          detectedRooms.forEach((r) => {
            if (!houseConfig.roomsByFloor[targetFloor].includes(r)) {
              houseConfig.roomsByFloor[targetFloor].push(r);
            }
          });
        }
        // Automatically enable cutaway so the user immediately sees the rooms inside
        houseConfig.cutaway = true;
        const cutawayBtn = document.getElementById("ai-cutaway-btn");
        if (cutawayBtn) cutawayBtn.textContent = "Show Exterior Walls";
        const floorLabel = targetFloor === 0 ? "Ground Floor" : `Floor ${targetFloor}`;
        changes.push(`placed ${detectedRooms.join(", ")} on ${floorLabel}`);
      }
    }

    // Exterior wall color
    for (const [name, hex] of Object.entries(COLOR_MAP)) {
      if (text.includes(name)) {
        houseConfig.wallColor = hex;
        changes.push(`${name} exterior paint`);
        break;
      }
    }

    // Roof styles
    if (text.match(/sloped|pitched|kerala|traditional roof|triangle/)) {
      houseConfig.roofStyle = "sloped";
      changes.push("sloped roof");
    } else if (text.match(/dome|shikhara|temple roof/)) {
      houseConfig.roofStyle = "dome";
      changes.push("dome roof");
    } else if (text.match(/flat roof|modern roof|terrace/)) {
      houseConfig.roofStyle = "flat";
      changes.push("modern flat terrace roof");
    }

    // Exterior features
    if (text.includes("no balcony") || text.includes("remove balcony")) {
      houseConfig.balcony = false;
      changes.push("removed balcony");
    } else if (text.includes("balcony")) {
      houseConfig.balcony = true;
      changes.push("balcony");
    }

    if (text.match(/glass|modern exterior|luxury/)) {
      houseConfig.glassFacade = true;
      changes.push("glass exterior facade");
    }
    if (text.match(/garden|lawn|trees/)) {
      houseConfig.garden = true;
      changes.push("front garden & trees");
    }
    if (text.match(/compound|gate|boundary/)) {
      houseConfig.compoundWall = true;
      changes.push("compound wall");
    }

    // View mode toggle via voice
    if (text.match(/exterior view|outside|close wall|solid wall/)) {
      houseConfig.cutaway = false;
      changes.push("solid exterior view");
    } else if (text.match(/inside|interior|cutaway|x-ray|open wall/)) {
      houseConfig.cutaway = true;
      changes.push("interior cutaway view");
    }

    rebuild3DHouse();

    const reply =
      changes.length > 0
        ? `Done! Updated your 3D house with: ${changes.join(", ")}.`
        : 'Try asking for rooms or exterior styles like: "Add pooja temple, hall and kitchen on first floor" or "Make exterior white with sloped roof and glass facade."';

    addChatMessage("ai", reply);
    speakReply(reply);
  }

  // --- 4. Real-Time 3D House & Interior Generator (Three.js) ---
  function rebuild3DHouse() {
    if (!targetScene) return;

    if (houseGroup) {
      targetScene.remove(houseGroup);
    }

    houseGroup = new THREE.Group();
    houseGroup.name = "AI_Custom_House";

    const W = 12; // House width
    const D = 10; // House depth
    const H = 3.6; // Height per floor

    // Ground Plot & Garden
    const groundMat = new THREE.MeshStandardMaterial({ color: houseConfig.garden ? 0x4ade80 : 0x9ca3af });
    const ground = new THREE.Mesh(new THREE.BoxGeometry(22, 0.2, 20), groundMat);
    ground.position.y = -0.1;
    houseGroup.add(ground);

    if (houseConfig.garden) {
      addTree(-8.5, 6.5);
      addTree(8.5, 6.5);
      addTree(-8.5, -6.5);
    }

    // Compound Wall
    if (houseConfig.compoundWall) {
      const compMat = new THREE.MeshStandardMaterial({ color: 0xd6d3d1 });
      const backWall = new THREE.Mesh(new THREE.BoxGeometry(22, 1.5, 0.3), compMat);
      backWall.position.set(0, 0.75, -9.8);
      houseGroup.add(backWall);

      const leftWall = new THREE.Mesh(new THREE.BoxGeometry(0.3, 1.5, 20), compMat);
      leftWall.position.set(-10.8, 0.75, 0);
      houseGroup.add(leftWall);

      const rightWall = new THREE.Mesh(new THREE.BoxGeometry(0.3, 1.5, 20), compMat);
      rightWall.position.set(10.8, 0.75, 0);
      houseGroup.add(rightWall);
    }

    // Build Each Floor
    const wallMat = new THREE.MeshStandardMaterial({
      color: houseConfig.wallColor,
      transparent: houseConfig.cutaway,
      opacity: houseConfig.cutaway ? 0.18 : 1.0,
      depthWrite: !houseConfig.cutaway
    });

    const glassMat = new THREE.MeshStandardMaterial({
      color: 0x38bdf8,
      transparent: true,
      opacity: 0.45,
      metalness: 0.3,
      roughness: 0.1
    });

    for (let f = 0; f < houseConfig.floors; f++) {
      const yBase = f * H;

      // Floor Slab
      const slab = new THREE.Mesh(
        new THREE.BoxGeometry(W + 0.4, 0.25, D + 0.4),
        new THREE.MeshStandardMaterial({ color: 0xe2e8f0 })
      );
      slab.position.y = yBase + 0.125;
      houseGroup.add(slab);

      // Exterior Walls (Back, Left, Right, Front)
      const back = new THREE.Mesh(new THREE.BoxGeometry(W, H, 0.25), wallMat);
      back.position.set(0, yBase + H / 2, -D / 2);
      houseGroup.add(back);

      const left = new THREE.Mesh(new THREE.BoxGeometry(0.25, H, D), wallMat);
      left.position.set(-W / 2, yBase + H / 2, 0);
      houseGroup.add(left);

      const right = new THREE.Mesh(new THREE.BoxGeometry(0.25, H, D), wallMat);
      right.position.set(W / 2, yBase + H / 2, 0);
      houseGroup.add(right);

      // Hide front wall in cutaway mode so rooms are 100% visible
      if (!houseConfig.cutaway) {
        const frontMat = houseConfig.glassFacade ? glassMat : wallMat;
        const front = new THREE.Mesh(new THREE.BoxGeometry(W, H, 0.25), frontMat);
        front.position.set(0, yBase + H / 2, D / 2);
        houseGroup.add(front);

        // Front Windows & Door
        if (!houseConfig.glassFacade) {
          const win1 = new THREE.Mesh(new THREE.BoxGeometry(2.2, 1.4, 0.32), glassMat);
          win1.position.set(-3.4, yBase + 1.9, D / 2);
          houseGroup.add(win1);

          const win2 = new THREE.Mesh(new THREE.BoxGeometry(2.2, 1.4, 0.32), glassMat);
          win2.position.set(3.4, yBase + 1.9, D / 2);
          houseGroup.add(win2);
        }

        if (f === 0) {
          const door = new THREE.Mesh(
            new THREE.BoxGeometry(1.6, 2.5, 0.35),
            new THREE.MeshStandardMaterial({ color: 0x78350f })
          );
          door.position.set(0, yBase + 1.25, D / 2);
          houseGroup.add(door);
        }
      }

      // Upper Floor Balcony
      if (houseConfig.balcony && f > 0) {
        const balSlab = new THREE.Mesh(
          new THREE.BoxGeometry(W * 0.65, 0.2, 2.0),
          new THREE.MeshStandardMaterial({ color: 0xcbd5e1 })
        );
        balSlab.position.set(0, yBase + 0.1, D / 2 + 1.0);
        houseGroup.add(balSlab);

        const rail = new THREE.Mesh(new THREE.BoxGeometry(W * 0.65, 1.0, 0.1), glassMat);
        rail.position.set(0, yBase + 0.6, D / 2 + 1.95);
        houseGroup.add(rail);
      }

      // Build Requested Interior Rooms on This Floor
      const rooms = houseConfig.roomsByFloor[f] || [];
      buildRoomsOnFloor(rooms, yBase + 0.25, W, D);
    }

    // Build Roof
    const yTop = houseConfig.floors * H;
    if (houseConfig.roofStyle === "sloped") {
      const roof = new THREE.Mesh(
        new THREE.ConeGeometry(W * 0.82, 3.2, 4),
        new THREE.MeshStandardMaterial({ color: 0x9a3412 })
      );
      roof.rotation.y = Math.PI / 4;
      roof.scale.set(1, 1, D / W);
      roof.position.y = yTop + 1.6;
      houseGroup.add(roof);
    } else {
      // Modern Flat Terrace
      const roofSlab = new THREE.Mesh(
        new THREE.BoxGeometry(W + 0.6, 0.3, D + 0.6),
        new THREE.MeshStandardMaterial({ color: 0x64748b })
      );
      roofSlab.position.y = yTop + 0.15;
      houseGroup.add(roofSlab);

      if (houseConfig.roofStyle === "dome") {
        const dome = new THREE.Mesh(
          new THREE.SphereGeometry(2.2, 24, 16, 0, Math.PI * 2, 0, Math.PI / 2),
          new THREE.MeshStandardMaterial({ color: 0xf59e0b, metalness: 0.4 })
        );
        dome.position.y = yTop + 0.3;
        houseGroup.add(dome);
      }
    }

    targetScene.add(houseGroup);
  }

  // --- 5. Room Interior Builder (Temple/Pooja, Hall, Kitchen, Bedroom, etc.) ---
  function buildRoomsOnFloor(rooms, yFloor, W, D) {
    if (!rooms.length) return;
    const slots = [
      { x: -W / 4, z: -D / 4 },
      { x: W / 4, z: -D / 4 },
      { x: -W / 4, z: D / 4 },
      { x: W / 4, z: D / 4 }
    ];

    rooms.slice(0, 4).forEach((roomType, idx) => {
      const pos = slots[idx];
      const roomGroup = new THREE.Group();
      roomGroup.position.set(pos.x, yFloor, pos.z);

      if (roomType === "pooja") {
        // Marble floor + Mini Temple Mandir with Shikhara + Warm Diya Glow
        const floor = new THREE.Mesh(
          new THREE.BoxGeometry(4.6, 0.08, 3.8),
          new THREE.MeshStandardMaterial({ color: 0xfef3c7 })
        );
        roomGroup.add(floor);

        const altar = new THREE.Mesh(
          new THREE.BoxGeometry(1.6, 1.0, 1.2),
          new THREE.MeshStandardMaterial({ color: 0xb45309 })
        );
        altar.position.set(0, 0.5, -0.8);
        roomGroup.add(altar);

        const shikhara = new THREE.Mesh(
          new THREE.ConeGeometry(1.1, 1.4, 4),
          new THREE.MeshStandardMaterial({ color: 0xf59e0b, metalness: 0.5 })
        );
        shikhara.rotation.y = Math.PI / 4;
        shikhara.position.set(0, 1.7, -0.8);
        roomGroup.add(shikhara);

        const diyaLight = new THREE.PointLight(0xffaa33, 1.5, 6);
        diyaLight.position.set(0, 1.3, 0);
        roomGroup.add(diyaLight);

        roomGroup.add(createTextSprite("God's Temple (Pooja)", "#b45309"));
      } else if (roomType === "hall") {
        // Living Hall with Carpet & Sofa
        const rug = new THREE.Mesh(
          new THREE.BoxGeometry(4.6, 0.08, 3.8),
          new THREE.MeshStandardMaterial({ color: 0xbfdbfe })
        );
        roomGroup.add(rug);

        const sofa = new THREE.Mesh(
          new THREE.BoxGeometry(2.6, 0.8, 1.0),
          new THREE.MeshStandardMaterial({ color: 0x1e3a8a })
        );
        sofa.position.set(0, 0.4, -0.9);
        roomGroup.add(sofa);

        const table = new THREE.Mesh(
          new THREE.BoxGeometry(1.4, 0.45, 0.8),
          new THREE.MeshStandardMaterial({ color: 0x92400e })
        );
        table.position.set(0, 0.25, 0.5);
        roomGroup.add(table);

        roomGroup.add(createTextSprite("Living Hall", "#1d4ed8"));
      } else if (roomType === "kitchen") {
        // Kitchen with L-Counter & Stove
        const tile = new THREE.Mesh(
          new THREE.BoxGeometry(4.6, 0.08, 3.8),
          new THREE.MeshStandardMaterial({ color: 0xe2e8f0 })
        );
        roomGroup.add(tile);

        const counter = new THREE.Mesh(
          new THREE.BoxGeometry(3.4, 0.9, 0.9),
          new THREE.MeshStandardMaterial({ color: 0x1f2937 })
        );
        counter.position.set(0, 0.45, -1.1);
        roomGroup.add(counter);

        const stove = new THREE.Mesh(
          new THREE.BoxGeometry(1.0, 0.1, 0.6),
          new THREE.MeshStandardMaterial({ color: 0xef4444 })
        );
        stove.position.set(-0.5, 0.95, -1.1);
        roomGroup.add(stove);

        roomGroup.add(createTextSprite("Kitchen", "#b91c1c"));
      } else if (roomType === "bedroom") {
        // Bedroom with Bed
        const bed = new THREE.Mesh(
          new THREE.BoxGeometry(2.2, 0.6, 2.4),
          new THREE.MeshStandardMaterial({ color: 0x7c3aed })
        );
        bed.position.set(0, 0.3, -0.2);
        roomGroup.add(bed);
        roomGroup.add(createTextSprite("Bedroom", "#6d28d9"));
      } else {
        // Generic Room (Bathroom / Parking)
        const pad = new THREE.Mesh(
          new THREE.BoxGeometry(4.4, 0.1, 3.6),
          new THREE.MeshStandardMaterial({ color: 0x64748b })
        );
        roomGroup.add(pad);
        roomGroup.add(createTextSprite(roomType.toUpperCase(), "#334155"));
      }

      houseGroup.add(roomGroup);
    });
  }

  function addTree(x, z) {
    const trunk = new THREE.Mesh(
      new THREE.CylinderGeometry(0.2, 0.25, 1.5, 8),
      new THREE.MeshStandardMaterial({ color: 0x78350f })
    );
    trunk.position.set(x, 0.75, z);
    const leaves = new THREE.Mesh(
      new THREE.SphereGeometry(1.1, 12, 12),
      new THREE.MeshStandardMaterial({ color: 0x15803d })
    );
    leaves.position.set(x, 2.0, z);
    houseGroup.add(trunk, leaves);
  }

  function createTextSprite(label, bgColor) {
    const canvas = document.createElement("canvas");
    canvas.width = 320;
    canvas.height = 80;
    const ctx = canvas.getContext("2d");
    ctx.fillStyle = bgColor;
    ctx.fillRect(10, 15, 300, 50);
    ctx.fillStyle = "#ffffff";
    ctx.font = "bold 24px sans-serif";
    ctx.textAlign = "center";
    ctx.fillText(label, 160, 48);

    const texture = new THREE.CanvasTexture(canvas);
    const sprite = new THREE.Sprite(new THREE.SpriteMaterial({ map: texture }));
    sprite.scale.set(3.4, 0.85, 1);
    sprite.position.set(0, 2.4, 0);
    return sprite;
  }

  function addChatMessage(role, text) {
    const box = document.getElementById("ai-chat-log");
    if (!box) return;
    const msg = document.createElement("div");
    msg.className = `ai-msg ${role}`;
    msg.textContent = text;
    box.appendChild(msg);
    box.scrollTop = box.scrollHeight;
  }

  function speakReply(text) {
    if ("speechSynthesis" in window) {
      window.speechSynthesis.cancel();
      const utter = new SpeechSynthesisUtterance(text);
      utter.lang = "en-IN";
      window.speechSynthesis.speak(utter);
    }
  }

  return { init, handleUserPrompt, rebuild3DHouse };
})();