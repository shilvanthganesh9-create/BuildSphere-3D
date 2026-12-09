// employees.js — Demo Employee Directory & Company Request System

(() => {
  const DEMO_EMPLOYEES = [
    {
      id: "emp-1",
      name: "Rohan Deshmukh",
      role: "Senior Civil Engineer",
      company: "Deccan Infra & Builders Group",
      experience: "8 Years Exp.",
      location: "Bengaluru / Kalaburagi",
      phone: "+91 98000 11223 (Temp)",
      email: "rohan.demo@deccaninfra.example",
      specialty: "RCC Structure, Foundation & Civil Costing",
      status: "Available"
    },
    {
      id: "emp-2",
      name: "Ananya Kulkarni",
      role: "3D Residential Architect",
      company: "VastuCraft Design Studio",
      experience: "6 Years Exp.",
      location: "Pune / Hyderabad",
      phone: "+91 98000 44556 (Temp)",
      email: "ananya.demo@vastucraft.example",
      specialty: "3D Exterior Elevation, Duplex & Vastu Layouts",
      status: "Available"
    },
    {
      id: "emp-3",
      name: "Vikram Patil",
      role: "Electrical & Plumbing Lead",
      company: "Apex MEP Engineering Co.",
      experience: "9 Years Exp.",
      location: "Hubballi / Karnataka",
      phone: "+91 98000 77889 (Temp)",
      email: "vikram.demo@apexmep.example",
      specialty: "Home Wiring, Solar Setup & Plumbing Lines",
      status: "Available"
    },
    {
      id: "emp-4",
      name: "Meera Nair",
      role: "Interior & Pooja Space Designer",
      company: "Aura Home Interiors Group",
      experience: "5 Years Exp.",
      location: "Mysuru / Bengaluru",
      phone: "+91 98000 99001 (Temp)",
      email: "meera.demo@aurahomes.example",
      specialty: "Temple/Pooja Room, Modular Kitchen & Living Hall",
      status: "Available"
    }
  ];

  let selectedEmployee = null;
  const STORAGE_KEY = "buildsphere_sent_requests";

  function initEmployees() {
    renderEmployeeCards();
    renderSentRequests();
    setupModalEvents();
  }

  function renderEmployeeCards() {
    const grid = document.getElementById("employee-grid");
    if (!grid) return;

    grid.innerHTML = "";
    DEMO_EMPLOYEES.forEach((emp) => {
      const card = document.createElement("div");
      card.className = "emp-card";
      card.innerHTML = `
        <div class="emp-card-top">
          <div class="emp-avatar">${emp.name.charAt(0)}</div>
          <div>
            <h4>${emp.name}</h4>
            <span class="emp-role">${emp.role}</span>
          </div>
          <span class="emp-status">${emp.status}</span>
        </div>

        <div class="emp-company">🏢 ${emp.company}</div>

        <ul class="emp-details">
          <li><strong>Experience:</strong> ${emp.experience}</li>
          <li><strong>Location:</strong> ${emp.location}</li>
          <li><strong>Specialty:</strong> ${emp.specialty}</li>
          <li><strong>Phone:</strong> ${emp.phone}</li>
          <li><strong>Email:</strong> ${emp.email}</li>
        </ul>

        <button type="button" class="emp-approach-btn" data-emp-id="${emp.id}">
          Approach & Send Request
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
        <strong>Sending Request To:</strong> ${emp.name} (${emp.role})<br/>
        <strong>Group / Company:</strong> ${emp.company}<br/>
        <strong>Temp Contact:</strong> ${emp.email}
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
        const userMessage = document.getElementById("req-user-message").value.trim();

        const newRequest = {
          refId: "REQ-" + Math.floor(1000 + Math.random() * 9000),
          employeeName: selectedEmployee.name,
          company: selectedEmployee.company,
          userName,
          userContact,
          userMessage,
          time: new Date().toLocaleString()
        };

        const existing = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
        existing.unshift(newRequest);
        localStorage.setItem(STORAGE_KEY, JSON.stringify(existing));

        alert(
          `Request ${newRequest.refId} sent to ${selectedEmployee.name} at ${selectedEmployee.company}!`
        );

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
      meta.textContent = `From: ${req.userName} (${req.userContact}) • ${req.time}`;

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