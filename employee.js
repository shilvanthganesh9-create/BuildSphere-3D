// employees.js — Demo Employee Directory & Direct Company/Group Request System

(() => {
  const DEMO_EMPLOYEES = [
    {
      id: "BS-EMP-101",
      dept: "Civil",
      name: "Rohan Deshmukh",
      role: "Senior Civil & Structural Engineer",
      company: "Deccan Infra & Builders Group",
      experience: "9 Years Exp. • 42 Projects",
      rating: "4.9 / 5.0",
      location: "Kalaburagi & Bengaluru",
      phone: "+91 98000 11223 (Demo Temp)",
      email: "rohan.deshmukh@deccaninfra.demo",
      specialty: "RCC Frame, Soil Testing, Foundation & BOQ Costing",
      fee: "₹25 / sq.ft (Est.)",
      status: "Available"
    },
    {
      id: "BS-EMP-102",
      dept: "Architect",
      name: "Ananya Kulkarni",
      role: "Lead 3D Residential Architect",
      company: "VastuCraft Design Studio Pvt. Ltd.",
      experience: "7 Years Exp. • 58 Projects",
      rating: "4.8 / 5.0",
      location: "Bengaluru & Pune",
      phone: "+91 98000 44556 (Demo Temp)",
      email: "ananya.k@vastucraft.demo",
      specialty: "3D Duplex Elevations, Vastu Floor Plans & Urban Permits",
      fee: "₹40 / sq.ft (Est.)",
      status: "Available"
    },
    {
      id: "BS-EMP-103",
      dept: "MEP",
      name: "Vikram Patil",
      role: "Electrical & Plumbing Head (MEP)",
      company: "Apex MEP Engineering Group",
      experience: "10 Years Exp. • 65 Projects",
      rating: "4.9 / 5.0",
      location: "Hubballi & Bengaluru",
      phone: "+91 98000 77889 (Demo Temp)",
      email: "vikram.patil@apexmep.demo",
      specialty: "Smart Home Wiring, Solar Rooftops, DB Load & CPVC Plumbing",
      fee: "₹18 / sq.ft (Est.)",
      status: "Available"
    },
    {
      id: "BS-EMP-104",
      dept: "Interior",
      name: "Meera Nair",
      role: "Interior & Pooja Space Designer",
      company: "Aura Home Interiors Group",
      experience: "6 Years Exp. • 37 Projects",
      rating: "4.8 / 5.0",
      location: "Mysuru & Bengaluru",
      phone: "+91 98000 99001 (Demo Temp)",
      email: "meera.nair@aurahomes.demo",
      specialty: "God's Temple / Pooja Room, Modular Kitchen & Living Hall",
      fee: "₹35 / sq.ft (Est.)",
      status: "Available"
    },
    {
      id: "BS-EMP-105",
      dept: "Civil",
      name: "Suresh Gowda",
      role: "Geospatial Land Surveyor & Drone Specialist",
      company: "GeoGrid Karnataka Survey Associates",
      experience: "8 Years Exp. • 90+ Surveys",
      rating: "4.7 / 5.0",
      location: "Kalaburagi, Belagavi & Bengaluru",
      phone: "+91 98000 33445 (Demo Temp)",
      email: "suresh.gowda@geogrid.demo",
      specialty: "Drone Photogrammetry, Plot Boundary Marking & Slope DEM",
      fee: "₹4,500 / survey (Est.)",
      status: "Available"
    },
    {
      id: "BS-EMP-106",
      dept: "Architect",
      name: "Arjun Shetty",
      role: "Contemporary Villa & Facade Designer",
      company: "Skyline Urban Architects Group",
      experience: "11 Years Exp. • 74 Projects",
      rating: "4.9 / 5.0",
      location: "Mangaluru & Bengaluru",
      phone: "+91 98000 66778 (Demo Temp)",
      email: "arjun.shetty@skylinearch.demo",
      specialty: "Cantilever Villas, Glass Facades & Sustainable Terraces",
      fee: "₹45 / sq.ft (Est.)",
      status: "Available"
    }
  ];

  let selectedEmployee = null;
  let activeDept = "all";
  const STORAGE_KEY = "buildsphere_sent_requests";

  function initEmployees() {
    renderEmployeeCards();
    renderSentRequests();
    setupFilters();
    setupModalEvents();
  }

  function setupFilters() {
    document.querySelectorAll(".emp-filter-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        document.querySelectorAll(".emp-filter-btn").forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        activeDept = btn.getAttribute("data-dept") || "all";
        renderEmployeeCards();
      });
    });
  }

  function renderEmployeeCards() {
    const grid = document.getElementById("employee-grid");
    if (!grid) return;

    const filtered =
      activeDept === "all"
        ? DEMO_EMPLOYEES
        : DEMO_EMPLOYEES.filter((e) => e.dept === activeDept);

    grid.innerHTML = "";
    filtered.forEach((emp) => {
      const card = document.createElement("div");
      card.className = "emp-card";
      card.innerHTML = `
        <div>
          <div class="emp-card-top">
            <div class="emp-avatar">${emp.name.split(" ").map((n) => n[0]).join("")}</div>
            <div>
              <h4>${emp.name}</h4>
              <span class="emp-role">${emp.role}</span>
            </div>
            <span class="emp-status">${emp.status}</span>
          </div>

          <div class="emp-company">🏢 ${emp.company}</div>

          <ul class="emp-details">
            <li><strong>Employee ID:</strong> ${emp.id} &nbsp;|&nbsp; <strong>Rating:</strong> ⭐ ${emp.rating}</li>
            <li><strong>Experience:</strong> ${emp.experience}</li>
            <li><strong>Location:</strong> ${emp.location}</li>
            <li><strong>Specialty:</strong> ${emp.specialty}</li>
            <li><strong>Indicative Fee:</strong> ${emp.fee}</li>
            <li><strong>Temp Phone:</strong> ${emp.phone}</li>
            <li><strong>Temp Email:</strong> ${emp.email}</li>
          </ul>
        </div>

        <button type="button" class="emp-approach-btn" data-emp-id="${emp.id}">
          Approach &amp; Send Request to Group
        </button>
      `;
      grid.appendChild(card);
    });

    grid.querySelectorAll(".emp-approach-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const empId = btn.getAttribute("data-emp-id");
        const emp = DEMO_EMPLOYEES.find((e) => e.id === empId);
        if (emp) openRequestModal(emp);
      });
    });
  }

  function openRequestModal(emp) {
    selectedEmployee = emp;
    const modal = document.getElementById("emp-request-modal");
    const title = document.getElementById("emp-modal-title");
    const targetInfo = document.getElementById("emp-target-info");

    if (title) title.textContent = `Approach ${emp.name}`;
    if (targetInfo) {
      targetInfo.innerHTML = `
        <strong>Professional:</strong> ${emp.name} (${emp.id})<br/>
        <strong>Role:</strong> ${emp.role}<br/>
        <strong>Group / Company:</strong> ${emp.company}<br/>
        <strong>Temp Contact:</strong> ${emp.phone} • ${emp.email}
      `;
    }
    if (modal) modal.classList.remove("emp-hidden");
  }

  function closeRequestModal() {
    const modal = document.getElementById("emp-request-modal");
    const form = document.getElementById("emp-request-form");
    if (modal) modal.classList.add("emp-hidden");
    if (form) form.reset();
    selectedEmployee = null;
  }

  function setupModalEvents() {
    const closeBtn = document.getElementById("emp-modal-close");
    const cancelBtn = document.getElementById("emp-modal-cancel");
    const modal = document.getElementById("emp-request-modal");
    const form = document.getElementById("emp-request-form");

    if (closeBtn) closeBtn.addEventListener("click", closeRequestModal);
    if (cancelBtn) cancelBtn.addEventListener("click", closeRequestModal);
    if (modal) {
      modal.addEventListener("click", (e) => {
        if (e.target === modal) closeRequestModal();
      });
    }

    if (form) {
      form.addEventListener("submit", (e) => {
        e.preventDefault();
        if (!selectedEmployee) return;

        const userName = document.getElementById("req-user-name").value.trim();
        const userContact = document.getElementById("req-user-contact").value.trim();
        const userPlot = document.getElementById("req-user-plot").value.trim();
        const userMessage = document.getElementById("req-user-message").value.trim();

        const newRequest = {
          refId: "REQ-" + Math.floor(1000 + Math.random() * 9000),
          employeeName: selectedEmployee.name,
          company: selectedEmployee.company,
          userName,
          userContact,
          userPlot,
          userMessage,
          time: new Date().toLocaleString()
        };

        const existing = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
        existing.unshift(newRequest);
        localStorage.setItem(STORAGE_KEY, JSON.stringify(existing));

        alert(`Request ${newRequest.refId} sent to ${selectedEmployee.name} (${selectedEmployee.company})!`);
        closeRequestModal();
        renderSentRequests();
      });
    }
  }

  function renderSentRequests() {
    const box = document.getElementById("sent-requests-box");
    const list = document.getElementById("sent-requests-list");
    if (!box || !list) return;

    const requests = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
    if (requests.length === 0) {
      box.classList.add("emp-hidden");
      return;
    }

    box.classList.remove("emp-hidden");
    list.innerHTML = "";

    requests.forEach((req) => {
      const item = document.createElement("div");
      item.className = "sent-req-item";

      const header = document.createElement("div");
      header.className = "sent-req-top";
      header.textContent = `${req.refId} • Sent to ${req.employeeName} (${req.company})`;

      const meta = document.createElement("div");
      meta.className = "sent-req-meta";
      meta.textContent = `From: ${req.userName} (${req.userContact}) • Plot: ${req.userPlot || "N/A"} • ${req.time}`;

      const msg = document.createElement("p");
      msg.className = "sent-req-msg";
      msg.textContent = req.userMessage;

      item.append(header, meta, msg);
      list.appendChild(item);
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initEmployees);
  } else {
    initEmployees();
  }
})();