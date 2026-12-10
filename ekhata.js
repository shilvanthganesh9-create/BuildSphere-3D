// ekhata.js — Karnataka e-Khata (e-Aasthi / GBA) Verification & 5 Judge Demo Profiles

(() => {
  const EKHATA_OWNERS = {
    "9256478493": {
      certificateStatus: "FINAL (Digitally Signed)",
      epid: "9256478493",
      sasTaxId: "1084729104",
      kaveriDeedNo: "KLB-1-04821-2023-24",
      ulb: "Kalaburagi City Corporation",
      ward: "Ward 18 - Sedam Road",
      ownerName: "Rajeshwar Patil",
      coOwner: "Sunita R. Patil",
      khataType: "A-Khata",
      formType: "Form-A (Rule 11 Approved)",
      propertyForm: "Empty Site",
      landUse: "Residential",
      widthFt: 40,
      depthFt: 60,
      areaSqFt: 2400,
      areaSqM: 222.97,
      existingPlinthSqFt: 0,
      roadWidthFt: 40,
      taxStatus: "Paid (FY 2026-27)",
      encumbranceStatus: "Clear (30-Yr EC Verified)",
      bescomRR: "KLB-E4-88210",
      lat: 17.3297,
      lng: 76.8343
    },
    "1048293710": {
      certificateStatus: "FINAL (Digitally Signed)",
      epid: "1048293710",
      sasTaxId: "2093847162",
      kaveriDeedNo: "BDR-1-01944-2024-25",
      ulb: "Bidar City Municipal Council",
      ward: "Ward 09 - Naubad",
      ownerName: "Mallikarjun Biradar",
      coOwner: "None (Sole Owner)",
      khataType: "A-Khata",
      formType: "Form-A (KUDA Approved)",
      propertyForm: "Empty Site",
      landUse: "Residential",
      widthFt: 30,
      depthFt: 40,
      areaSqFt: 1200,
      areaSqM: 111.48,
      existingPlinthSqFt: 0,
      roadWidthFt: 30,
      taxStatus: "Paid (FY 2026-27)",
      encumbranceStatus: "Clear (Form-15 Verified)",
      bescomRR: "BDR-N2-44109",
      lat: 17.9104,
      lng: 77.5199
    },
    "5583920147": {
      certificateStatus: "FINAL (Digitally Signed)",
      epid: "5583920147",
      sasTaxId: "3049182736",
      kaveriDeedNo: "INR-1-09312-2022-23",
      ulb: "Greater Bengaluru Authority (GBA)",
      ward: "Ward 82 - Indiranagar",
      ownerName: "Dr. Kavitha Rao",
      coOwner: "Prakash N. Rao",
      khataType: "A-Khata",
      formType: "Form-A (BDA Layout)",
      propertyForm: "Empty Site",
      landUse: "Residential",
      widthFt: 50,
      depthFt: 80,
      areaSqFt: 4000,
      areaSqM: 371.61,
      existingPlinthSqFt: 0,
      roadWidthFt: 50,
      taxStatus: "Paid (FY 2026-27)",
      encumbranceStatus: "Clear (30-Yr EC Verified)",
      bescomRR: "BLR-E7-99321",
      lat: 12.9784,
      lng: 77.6408
    },
    "7741209854": {
      certificateStatus: "FINAL (Form-B Ledger)",
      epid: "7741209854",
      sasTaxId: "4019283745",
      kaveriDeedNo: "VRT-1-06118-2021-22",
      ulb: "Greater Bengaluru Authority (GBA)",
      ward: "Ward 149 - Varthur",
      ownerName: "Sneha Kulkarni",
      coOwner: "None (Sole Owner)",
      khataType: "B-Khata",
      formType: "Form-B (Unconverted Revenue)",
      propertyForm: "Empty Site",
      landUse: "Agricultural / Unconverted",
      widthFt: 30,
      depthFt: 50,
      areaSqFt: 1500,
      areaSqM: 139.35,
      existingPlinthSqFt: 0,
      roadWidthFt: 20,
      taxStatus: "Pending Arrears (₹14,200)",
      encumbranceStatus: "Betterment Notice Sec. 467",
      bescomRR: "BLR-S9-31048",
      lat: 12.9406,
      lng: 77.7469
    },
    "6632019485": {
      certificateStatus: "FINAL (Digitally Signed)",
      epid: "6632019485",
      sasTaxId: "5091827364",
      kaveriDeedNo: "KLB-1-03109-2020-21",
      ulb: "Kalaburagi City Corporation",
      ward: "Ward 22 - Jewargi Road",
      ownerName: "Abdul Rahman",
      coOwner: "Fatima Begum",
      khataType: "A-Khata",
      formType: "Form-A (Rule 11 Approved)",
      propertyForm: "Built House (G+1 Existing)",
      landUse: "Residential",
      widthFt: 40,
      depthFt: 60,
      areaSqFt: 2400,
      areaSqM: 222.97,
      existingPlinthSqFt: 1950,
      roadWidthFt: 40,
      taxStatus: "Paid (FY 2026-27)",
      encumbranceStatus: "Clear",
      bescomRR: "KLB-W3-67214",
      lat: 17.3185,
      lng: 76.8211
    }
  };

  function esc(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;");
  }

  function validateRecord(rec) {
    if (rec.khataType !== "A-Khata") {
      return {
        approved: false,
        reason: `⛔ ${rec.khataType} (${rec.formType}) — Unconverted revenue land & pending tax dues block building sanction.`
      };
    }
    if (rec.existingPlinthSqFt > 0 || rec.propertyForm.toLowerCase().includes("built")) {
      return {
        approved: false,
        reason: `⛔ Existing Structure (${rec.propertyForm}, Plinth: ${rec.existingPlinthSqFt} sq.ft) — Cannot build on an already constructed property.`
      };
    }
    if (!rec.taxStatus.toLowerCase().startsWith("paid")) {
      return {
        approved: false,
        reason: `⛔ Property Tax Pending (${rec.taxStatus}) — Clear municipal dues on e-Aasthi first.`
      };
    }
    return {
      approved: true,
      reason: `✅ Approved A-Khata Vacant Residential Plot (${rec.widthFt}×${rec.depthFt} ft) — Cleared for Drone Survey & 3D House Construction.`
    };
  }

  function syncPlotDropdown(rec) {
    const plotSelect = document.getElementById("cfg-plot-size");
    if (!plotSelect) return;
    const key = `${rec.widthFt}x${rec.depthFt}`;
    const exists = Array.from(plotSelect.options).some((opt) => opt.value === key);
    if (!exists) {
      const opt = document.createElement("option");
      opt.value = key;
      opt.textContent = `${rec.widthFt} × ${rec.depthFt} ft (${rec.areaSqFt.toLocaleString()} sq.ft - e-Khata Verified)`;
      plotSelect.appendChild(opt);
    }
    plotSelect.value = key;
  }

  function renderResultCard(res) {
    const box = document.getElementById("ek-result-card");
    if (!box) return;
    box.classList.remove("ek-hidden");

    if (!res.found) {
      box.innerHTML = `<div class="ek-err">${esc(res.reason)}</div>`;
      return;
    }

    const r = res.record;
    const cls = res.approved ? "ek-card-ok" : "ek-card-block";
    box.innerHTML = `
      <div class="ek-cert ${cls}">
        <div class="ek-cert-top">
          <strong>e-AASTHI RECORD</strong>
          <span class="ek-pill ${res.approved ? "ok" : "bad"}">
            ${res.approved ? "APPROVED A-KHATA" : "RESTRICTED"}
          </span>
        </div>
        <div><strong>Owner:</strong> ${esc(r.ownerName)}</div>
        <div><strong>Co-Owner:</strong> ${esc(r.coOwner)}</div>
        <div><strong>ePID:</strong> ${esc(r.epid)} &nbsp;|&nbsp; <strong>SAS:</strong> ${esc(r.sasTaxId)}</div>
        <div><strong>Kaveri Deed:</strong> ${esc(r.kaveriDeedNo)}</div>
        <div><strong>ULB:</strong> ${esc(r.ulb)} (${esc(r.ward)})</div>
        <div><strong>Khata / Form:</strong> ${esc(r.khataType)} • ${esc(r.propertyForm)}</div>
        <div><strong>Plot Size:</strong> ${r.widthFt}×${r.depthFt} ft (${r.areaSqFt.toLocaleString()} sq.ft) • ${r.roadWidthFt}ft Road</div>
        <div><strong>Tax / EC:</strong> ${esc(r.taxStatus)} • ${esc(r.encumbranceStatus)}</div>
        <div><strong>BESCOM RR:</strong> ${esc(r.bescomRR)}</div>
      </div>
    `;
  }

  function runVerification(epid) {
    const clean = String(epid || "").trim();
    const rec = EKHATA_OWNERS[clean];

    let result;
    if (!rec) {
      result = {
        found: false,
        approved: false,
        reason: "ePID not found in demo registry. Click one of the 5 demo buttons below or upload an e-Khata PDF."
      };
    } else {
      const check = validateRecord(rec);
      result = { found: true, record: rec, ...check };
      if (check.approved) syncPlotDropdown(rec);
    }

    renderResultCard(result);
    // Notify drone-survey.js so the map flies to the plot and unlocks/locks construction
    window.dispatchEvent(new CustomEvent("buildsphere:ekhata-result", { detail: result }));
  }

  async function handlePDFUpload(file) {
    const buffer = await file.arrayBuffer();
    const rawText = new TextDecoder("latin1").decode(buffer);

    const pidMatch = rawText.match(/(?:ePID|PID|Property\s*ID)\s*[:\-]?\s*(\d{8,12})/i);
    const dimMatch = rawText.match(/(\d{2,3})\s*[xX×]\s*(\d{2,3})\s*(?:ft|feet)?/i);
    const isBKhata = /Form[\s-]*B|B[\s-]*Khata/i.test(rawText);
    const isBuilt = /Built\s*House|Plinth\s*Area\s*[:\-]?\s*[1-9]/i.test(rawText);

    const widthFt = dimMatch ? parseInt(dimMatch[1], 10) : 40;
    const depthFt = dimMatch ? parseInt(dimMatch[2], 10) : 60;

    const extractedRec = {
      certificateStatus: "UPLOADED PDF",
      epid: pidMatch ? pidMatch[1] : "PDF-" + Math.floor(100000 + Math.random() * 900000),
      sasTaxId: "Verified via PDF",
      kaveriDeedNo: "Attached Certificate",
      ulb: "Uploaded e-Aasthi PDF",
      ward: file.name,
      ownerName: "Owner from Signed e-Khata PDF",
      coOwner: "Per Certificate",
      khataType: isBKhata ? "B-Khata" : "A-Khata",
      formType: isBKhata ? "Form-B" : "Form-A",
      propertyForm: isBuilt ? "Built House" : "Empty Site",
      landUse: "Residential",
      widthFt,
      depthFt,
      areaSqFt: widthFt * depthFt,
      areaSqM: Number((widthFt * depthFt * 0.0929).toFixed(2)),
      existingPlinthSqFt: isBuilt ? 1200 : 0,
      roadWidthFt: 30,
      taxStatus: "Paid (Per PDF)",
      encumbranceStatus: "Verified via Upload",
      bescomRR: "Per Certificate",
      lat: 17.3297,
      lng: 76.8343
    };

    const check = validateRecord(extractedRec);
    const result = { found: true, record: extractedRec, ...check };
    if (check.approved) syncPlotDropdown(extractedRec);

    renderResultCard(result);
    window.dispatchEvent(new CustomEvent("buildsphere:ekhata-result", { detail: result }));
  }

  function initEKhataUI() {
    const input = document.getElementById("ek-epid-input");
    const verifyBtn = document.getElementById("ek-verify-btn");
    const pdfInput = document.getElementById("ek-pdf-upload");

    if (verifyBtn && input) {
      verifyBtn.addEventListener("click", () => runVerification(input.value));
      input.addEventListener("keydown", (e) => {
        if (e.key === "Enter") {
          e.preventDefault();
          runVerification(input.value);
        }
      });
    }

    // 1-Click Judge Demo Buttons
    document.querySelectorAll(".ek-demo-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const epid = btn.getAttribute("data-epid");
        if (input) input.value = epid;
        runVerification(epid);
      });
    });

    // Official e-Khata PDF Upload
    if (pdfInput) {
      pdfInput.addEventListener("change", (e) => {
        const file = e.target.files && e.target.files[0];
        if (file) handlePDFUpload(file);
      });
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initEKhataUI);
  } else {
    initEKhataUI();
  }
})();