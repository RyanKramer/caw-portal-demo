(function () {
  "use strict";

  const ACCOUNTS = {
    res: {
      acctNum: "CAW-409182-01",
      greeting: { en: "Good afternoon, Jordan", es: "Buenas tardes, Jordan" },
      sub: "1842 Riverdale Rd, Little Rock, AR 72202 • Pulaski County • Meter #AMI-772419",
      balance: 64.82,
      mtdGal: "3,420",
      avgGal: "155 gal/day",
      projected: "$68.50",
      daily7: [
        { lbl: "Tue", cur: 148 },
        { lbl: "Wed", cur: 162 },
        { lbl: "Thu", cur: 139 },
        { lbl: "Fri", cur: 171 },
        { lbl: "Sat", cur: 215 },
        { lbl: "Sun", cur: 268 },
        { lbl: "Mon", cur: 254 }
      ]
    },
    com: {
      acctNum: "CAW-882014-04",
      greeting: { en: "Commercial Delegate View", es: "Vista Comercial Delegada" },
      sub: "410 W Capitol Ave, Little Rock, AR 72201 • Pulaski County • 2-in Meter #AMI-991042",
      balance: 412.60,
      mtdGal: "28,940",
      avgGal: "1,315 gal/day",
      projected: "$438.00",
      daily7: [
        { lbl: "Tue", cur: 1290 },
        { lbl: "Wed", cur: 1340 },
        { lbl: "Thu", cur: 1410 },
        { lbl: "Fri", cur: 1380 },
        { lbl: "Sat", cur: 620 },
        { lbl: "Sun", cur: 580 },
        { lbl: "Mon", cur: 1490 }
      ]
    }
  };

  const AMI_DATA = {
    hourly: {
      unit: "gal/hr",
      thresholdDefault: 12,
      points: [
        { lbl: "12a", cur: 6.4, prev: 0.2 }, { lbl: "2a", cur: 6.3, prev: 0.1 },
        { lbl: "4a", cur: 6.4, prev: 0.2 },  { lbl: "6a", cur: 14.8, prev: 11.2 },
        { lbl: "8a", cur: 22.1, prev: 18.5 }, { lbl: "10a", cur: 11.4, prev: 6.0 },
        { lbl: "12p", cur: 9.8, prev: 5.4 },  { lbl: "2p", cur: 7.2, prev: 3.1 },
        { lbl: "4p", cur: 8.6, prev: 4.8 },   { lbl: "6p", cur: 19.5, prev: 16.4 },
        { lbl: "8p", cur: 16.2, prev: 13.0 }, { lbl: "10p", cur: 6.5, prev: 1.4 }
      ]
    },
    daily: {
      unit: "gal/day",
      thresholdDefault: 240,
      points: [
        { lbl: "Dec 9", cur: 145, prev: 160 }, { lbl: "Dec 10", cur: 152, prev: 155 },
        { lbl: "Dec 11", cur: 138, prev: 149 }, { lbl: "Dec 12", cur: 161, prev: 170 },
        { lbl: "Dec 13", cur: 194, prev: 188 }, { lbl: "Dec 14", cur: 182, prev: 195 },
        { lbl: "Dec 15", cur: 148, prev: 152 }, { lbl: "Dec 16", cur: 162, prev: 158 },
        { lbl: "Dec 17", cur: 139, prev: 145 }, { lbl: "Dec 18", cur: 171, prev: 168 },
        { lbl: "Dec 19", cur: 215, prev: 190 }, { lbl: "Dec 20", cur: 268, prev: 184 },
        { lbl: "Dec 21", cur: 254, prev: 176 }, { lbl: "Dec 22", cur: 198, prev: 162 }
      ]
    },
    weekly: {
      unit: "gal/wk",
      thresholdDefault: 1400,
      points: [
        { lbl: "W1", cur: 1080, prev: 1190 }, { lbl: "W2", cur: 1120, prev: 1210 },
        { lbl: "W3", cur: 1045, prev: 1140 }, { lbl: "W4", cur: 1190, prev: 1250 },
        { lbl: "W5", cur: 1095, prev: 1180 }, { lbl: "W6", cur: 1160, prev: 1220 },
        { lbl: "W7", cur: 1210, prev: 1260 }, { lbl: "W8", cur: 1465, prev: 1195 }
      ]
    },
    monthly: {
      unit: "gal/mo",
      thresholdDefault: 5500,
      points: [
        { lbl: "Jan", cur: 3820, prev: 4100 }, { lbl: "Feb", cur: 3590, prev: 3880 },
        { lbl: "Mar", cur: 3910, prev: 4050 }, { lbl: "Apr", cur: 4280, prev: 4510 },
        { lbl: "May", cur: 4890, prev: 5120 }, { lbl: "Jun", cur: 5640, prev: 6180 },
        { lbl: "Jul", cur: 6120, prev: 6750 }, { lbl: "Aug", cur: 5980, prev: 6490 },
        { lbl: "Sep", cur: 5110, prev: 5340 }, { lbl: "Oct", cur: 4460, prev: 4680 },
        { lbl: "Nov", cur: 4120, prev: 4390 }, { lbl: "Dec", cur: 3420, prev: 3720 }
      ]
    }
  };

  const INCIDENTS = {
    "inc-1": {
      tagClass: "boil",
      tagText: "Boil Water Advisory",
      id: "CAW-BWA-104",
      title: "North Little Rock — Levy District (Camp Robinson Rd)",
      body: "Precautionary boil order issued following 8-in main valve replacement. Affecting ~142 connections. Water quality lab samples collected; anticipated lift: Dec 23, 2026 at 2:00 PM CST."
    },
    "inc-2": {
      tagClass: "warn",
      tagText: "Main Break Repair",
      id: "CAW-REP-219",
      title: "Southwest Little Rock — Baseline Rd & Chicot Rd",
      body: "Distribution crew on site repairing a 6-in cast-iron main break. Temporary low pressure or outage for ~38 connections. Estimated restoration: Today, 4:30 PM CST."
    },
    "inc-3": {
      tagClass: "info",
      tagText: "Planned Maintenance",
      id: "CAW-MNT-087",
      title: "Sherwood — Kiehl Ave Hydrant Flushing",
      body: "Routine unidirectional flushing to maintain water quality. Brief cloudiness or lower pressure possible between 1:00 PM and 3:30 PM CST. Water remains safe to drink."
    }
  };

  const I18N = {
    en: {
      activeAccount: "Active Service Account",
      navOverview: "Account Overview",
      navUsage: "Water Usage & AMI",
      navBilling: "Billing & Paymentus",
      navService: "Start / Stop / Transfer",
      navOutages: "Outages & Boil Orders"
    },
    es: {
      activeAccount: "Cuenta de Servicio Activa",
      navOverview: "Resumen de Cuenta",
      navUsage: "Consumo y Medidor AMI",
      navBilling: "Facturación y Paymentus",
      navService: "Iniciar / Transferir Servicio",
      navOutages: "Cortes y Avisos de Hervir"
    }
  };

  let currentAcct = "res";
  let currentLang = "en";
  let currentGranularity = "hourly";
  let userDailyThreshold = 240;

  // Navigation switching
  const navItems = document.querySelectorAll(".nav-item");
  const views = document.querySelectorAll(".portal-view");
  const sidebar = document.getElementById("sidebar");
  const btnOpenNav = document.getElementById("btn-open-nav");

  function switchView(viewName) {
    navItems.forEach((btn) => {
      const isMatch = btn.dataset.view === viewName;
      btn.classList.toggle("active", isMatch);
      if (isMatch) btn.setAttribute("aria-current", "page");
      else btn.removeAttribute("aria-current");
    });
    views.forEach((sec) => {
      const isMatch = sec.id === "view-" + viewName;
      sec.hidden = !isMatch;
      sec.classList.toggle("active", isMatch);
    });
    sidebar.classList.remove("open");
    btnOpenNav.setAttribute("aria-expanded", "false");
    document.getElementById("main-content").focus();
  }

  navItems.forEach((btn) => btn.addEventListener("click", () => switchView(btn.dataset.view)));
  document.querySelectorAll("[data-jump]").forEach((el) => {
    el.addEventListener("click", () => switchView(el.dataset.jump));
  });
  document.getElementById("btn-quick-pay").addEventListener("click", () => switchView("billing"));

  // Mobile nav
  btnOpenNav.addEventListener("click", () => {
    sidebar.classList.add("open");
    btnOpenNav.setAttribute("aria-expanded", "true");
  });
  document.getElementById("btn-close-nav").addEventListener("click", () => {
    sidebar.classList.remove("open");
    btnOpenNav.setAttribute("aria-expanded", "false");
  });

  // Staff View-As Mode (CSS-008)
  const btnViewAs = document.getElementById("btn-view-as");
  const viewAsRibbon = document.getElementById("view-as-ribbon");
  function setViewAs(on) {
    btnViewAs.setAttribute("aria-pressed", String(on));
    btnViewAs.textContent = on ? "Staff View-As: On" : "Staff View-As: Off";
    viewAsRibbon.hidden = !on;
  }
  btnViewAs.addEventListener("click", () => setViewAs(viewAsRibbon.hidden));
  document.getElementById("btn-exit-view-as").addEventListener("click", () => setViewAs(false));

  // Language Toggle (CSS-006)
  const btnLang = document.getElementById("btn-lang");
  btnLang.addEventListener("click", () => {
    currentLang = currentLang === "en" ? "es" : "en";
    btnLang.setAttribute("aria-pressed", String(currentLang === "es"));
    document.documentElement.lang = currentLang;
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const k = el.dataset.i18n;
      if (I18N[currentLang][k]) el.textContent = I18N[currentLang][k];
    });
    renderAccount();
  });

  // Account Switcher
  document.getElementById("account-select").addEventListener("change", (e) => {
    currentAcct = e.target.value;
    renderAccount();
  });

  function renderAccount() {
    const a = ACCOUNTS[currentAcct];
    document.getElementById("sidebar-acct-num").textContent = a.acctNum;
    document.getElementById("page-heading").textContent = a.greeting[currentLang];
    document.getElementById("page-sub").textContent = a.sub;
    document.getElementById("kpi-balance").textContent = "$" + a.balance.toFixed(2);
    document.getElementById("header-pay-amt").textContent = "$" + a.balance.toFixed(2);
    document.getElementById("kpi-mtd-gal").innerHTML = a.mtdGal + ' <span class="unit">gal</span>';
    document.getElementById("kpi-avg-gal").textContent = a.avgGal;
    document.getElementById("kpi-projected").textContent = a.projected;
    document.getElementById("pay-amount").value = a.balance.toFixed(2);
    document.getElementById("tbl-total").textContent = "$" + a.balance.toFixed(2);
    updatePaymentTotals();
    updatePlanPreview();
    renderMiniChart();
  }

  // Mini 7-day chart
  function renderMiniChart() {
    const container = document.getElementById("overview-mini-chart");
    const data = ACCOUNTS[currentAcct].daily7;
    const maxVal = Math.max(...data.map((d) => d.cur)) * 1.12;
    const thresh = currentAcct === "res" ? userDailyThreshold : 1400;
    container.innerHTML = data.map((d) => {
      const pct = Math.max(10, Math.round((d.cur / maxVal) * 100));
      const over = d.cur > thresh ? " over" : "";
      return '<div class="mini-bar-col">' +
        '<span class="mini-bar-val">' + d.cur + '</span>' +
        '<div class="mini-bar' + over + '" style="height:' + pct + '%;" title="' + d.lbl + ': ' + d.cur + ' gal"></div>' +
        '<span class="mini-bar-lbl">' + d.lbl + '</span>' +
      '</div>';
    }).join("");
  }

  // Main AMI Chart
  function renderAmiChart() {
    const cfg = AMI_DATA[currentGranularity];
    const showBench = document.getElementById("chk-benchmark").checked;
    const showThresh = document.getElementById("chk-threshold-line").checked;
    const thresh = currentGranularity === "daily" ? userDailyThreshold : cfg.thresholdDefault;
    const maxVal = Math.max(...cfg.points.flatMap((p) => [p.cur, p.prev]), thresh) * 1.15;
    const threshBottomPct = Math.min(92, Math.max(8, (thresh / maxVal) * 100));

    const container = document.getElementById("ami-main-chart");
    const threshHtml = showThresh
      ? '<div class="threshold-overlay" style="bottom:' + threshBottomPct + '%;"><span>Alert Threshold: ' + thresh + ' ' + cfg.unit + '</span></div>'
      : "";

    const colsHtml = cfg.points.map((p, idx) => {
      const hCur = Math.max(4, Math.round((p.cur / maxVal) * 100));
      const hPrev = Math.max(4, Math.round((p.prev / maxVal) * 100));
      const isOver = p.cur > thresh ? " warn" : "";
      const prevBar = showBench ? '<div class="bar-prev" style="height:' + hPrev + '%;"></div>' : "";
      return '<button type="button" class="ami-col" data-idx="' + idx + '" aria-label="' + p.lbl + ': ' + p.cur + ' ' + cfg.unit + '">' +
        '<div class="ami-bar-pair">' +
          '<div class="bar-cur' + isOver + '" style="height:' + hCur + '%;"></div>' +
          prevBar +
        '</div>' +
        '<span class="ami-col-lbl">' + p.lbl + '</span>' +
      '</button>';
    }).join("");

    container.innerHTML = '<div class="ami-bars-grid">' + threshHtml + colsHtml + '</div>';

    container.querySelectorAll(".ami-col").forEach((col) => {
      const inspect = () => {
        const p = cfg.points[Number(col.dataset.idx)];
        const delta = p.cur - p.prev;
        const sign = delta >= 0 ? "+" : "";
        document.getElementById("chart-inspector").innerHTML =
          '<strong>' + p.lbl + ':</strong> <span class="mono">' + p.cur + ' ' + cfg.unit + '</span> ' +
          '(Prior Period: <span class="mono">' + p.prev + ' ' + cfg.unit + '</span>, Delta: <span class="mono">' + sign + delta.toFixed(1) + '</span>)' +
          (p.cur > thresh ? ' — <strong>Exceeds alert threshold</strong>' : ' — Within normal range');
      };
      col.addEventListener("mouseenter", inspect);
      col.addEventListener("focus", inspect);
      col.addEventListener("click", inspect);
    });
  }

  document.querySelectorAll(".seg-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".seg-btn").forEach((b) => {
        b.classList.remove("active");
        b.setAttribute("aria-pressed", "false");
      });
      btn.classList.add("active");
      btn.setAttribute("aria-pressed", "true");
      currentGranularity = btn.dataset.granularity;
      renderAmiChart();
    });
  });
  document.getElementById("chk-benchmark").addEventListener("change", renderAmiChart);
  document.getElementById("chk-threshold-line").addEventListener("change", renderAmiChart);

  // Threshold form
  const slider = document.getElementById("threshold-slider");
  slider.addEventListener("input", () => {
    userDailyThreshold = Number(slider.value);
    document.getElementById("threshold-val-label").textContent = userDailyThreshold + " gal/day";
    document.getElementById("mini-threshold-readout").textContent = userDailyThreshold + " gal/day";
    renderMiniChart();
    if (currentGranularity === "daily") renderAmiChart();
  });
  document.getElementById("threshold-form").addEventListener("submit", (e) => {
    e.preventDefault();
    document.getElementById("threshold-feedback").textContent =
      "Saved! High-use alert set to " + userDailyThreshold + " gal/day (synced to Cayenta notification engine).";
  });

  // CSV Export
  document.getElementById("btn-export-csv").addEventListener("click", () => {
    const cfg = AMI_DATA[currentGranularity];
    const rows = ["Period,Current (" + cfg.unit + "),Prior Period (" + cfg.unit + ")"];
    cfg.points.forEach((p) => rows.push(p.lbl + "," + p.cur + "," + p.prev));
    const blob = new Blob([rows.join("\n")], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "CAW-AMI-Usage-" + currentGranularity + ".csv";
    a.click();
    URL.revokeObjectURL(url);
  });

  // Mark Leak Checked
  document.getElementById("btn-mark-checked").addEventListener("click", (e) => {
    e.target.textContent = "Re-Check Scheduled (Next AMI Audit: 6:00 PM CST)";
    e.target.disabled = true;
    document.getElementById("nav-leak-badge").textContent = "Monitoring";
  });

  // Paymentus Checkout & Fee Disclosure (CSS-010)
  const payAmountInput = document.getElementById("pay-amount");
  const payMethodRadios = document.querySelectorAll('input[name="payMethod"]');
  function updatePaymentTotals() {
    const base = Math.max(0, parseFloat(payAmountInput.value) || 0);
    const method = document.querySelector('input[name="payMethod"]:checked').value;
    const fee = method === "card" ? 1.95 : 0.00;
    document.getElementById("method-ach-card").classList.toggle("selected", method === "ach");
    document.getElementById("method-card-card").classList.toggle("selected", method === "card");
    document.getElementById("sum-base").textContent = "$" + base.toFixed(2);
    document.getElementById("sum-fee").textContent = "$" + fee.toFixed(2);
    document.getElementById("sum-total").textContent = "$" + (base + fee).toFixed(2);
  }
  payAmountInput.addEventListener("input", updatePaymentTotals);
  payMethodRadios.forEach((r) => r.addEventListener("change", updatePaymentTotals));

  document.getElementById("payment-form").addEventListener("submit", (e) => {
    e.preventDefault();
    const total = document.getElementById("sum-total").textContent;
    const conf = "PMT-" + Math.floor(100000 + Math.random() * 900000);
    const box = document.getElementById("payment-receipt-box");
    box.hidden = false;
    box.innerHTML = '<strong>Payment Authorized &amp; Posted to Cayenta CIS!</strong><br>' +
      'Confirmation <span class="mono">#' + conf + '</span> &bull; Amount: <span class="mono">' + total + '</span> &bull; Fee acceptance logged (' + new Date().toLocaleTimeString() + ').';
  });

  // AutoPay & Plan Estimator
  document.getElementById("toggle-autopay").addEventListener("change", (e) => {
    document.getElementById("kpi-autopay-status").textContent = e.target.checked ? "Enrolled (eCheck)" : "Not Enrolled";
  });
  function updatePlanPreview() {
    const months = Number(document.getElementById("plan-months").value);
    const bal = ACCOUNTS[currentAcct].balance;
    document.getElementById("plan-monthly-amt").textContent = "$" + (bal / months).toFixed(2) + " / mo";
  }
  document.getElementById("plan-months").addEventListener("change", updatePlanPreview);

  // Start/Stop/Transfer Wizard
  document.getElementById("svc-type").addEventListener("change", (e) => {
    const feeMap = { start: "$25.00", transfer: "$15.00", stop: "$0.00" };
    document.getElementById("svc-fee-est").textContent = feeMap[e.target.value];
  });
  document.getElementById("service-form").addEventListener("submit", (e) => {
    e.preventDefault();
    const addr = document.getElementById("svc-address").value.trim();
    const type = document.getElementById("svc-type").value.toUpperCase();
    const date = document.getElementById("svc-date").value;
    const wo = "CAY-WO-" + Math.floor(10000 + Math.random() * 89999);
    const box = document.getElementById("service-confirmation");
    box.hidden = false;
    box.innerHTML = '<strong>Service Order Created in Cayenta CIS!</strong><br>' +
      'Work Order <span class="mono">' + wo + '</span> &bull; ' + type + ' for <strong>' + addr + '</strong> effective <span class="mono">' + date + '</span>. Confirmation email sent.';
  });

  // Outage Map & Incident Details
  function selectIncident(id) {
    const inc = INCIDENTS[id];
    if (!inc) return;
    document.querySelectorAll(".inc-row").forEach((r) => r.classList.toggle("active", r.dataset.incident === id));
    document.getElementById("incident-detail-box").innerHTML =
      '<div class="inc-head"><span class="pill-tag ' + inc.tagClass + '">' + inc.tagText + '</span>' +
      '<span class="mono text-muted">ID: ' + inc.id + '</span></div>' +
      '<h4>' + inc.title + '</h4><p>' + inc.body + '</p>';
  }
  document.querySelectorAll("[data-incident]").forEach((el) => {
    el.addEventListener("click", () => selectIncident(el.dataset.incident));
  });

  document.getElementById("advisory-check-form").addEventListener("submit", (e) => {
    e.preventDefault();
    const val = document.getElementById("adv-addr").value.trim();
    const isLevy = /camp robinson|levy|nlr/i.test(val);
    const res = document.getElementById("advisory-result");
    if (isLevy) {
      res.style.color = "#B91C1C";
      res.textContent = "ADVISORY ACTIVE: " + val + " is inside Boil Water Advisory CAW-BWA-104 (Est. lift Dec 23, 2:00 PM CST).";
    } else {
      res.style.color = "#047857";
      res.textContent = "ALL CLEAR: No active outage or boil water advisory for " + val + ".";
    }
  });

  // Modal helpers (Accessible Bill PDF / Leak Adjustment Policy)
  const modal = document.getElementById("modal-backdrop");
  const modalTitle = document.getElementById("modal-title");
  const modalBody = document.getElementById("modal-body");

  function openModal(title, html) {
    modalTitle.textContent = title;
    modalBody.innerHTML = html;
    modal.hidden = false;
    document.getElementById("btn-modal-close").focus();
  }
  function closeModal() { modal.hidden = true; }
  document.getElementById("btn-modal-close").addEventListener("click", closeModal);
  document.getElementById("btn-modal-dismiss").addEventListener("click", closeModal);
  modal.addEventListener("click", (e) => { if (e.target === modal) closeModal(); });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape" && !modal.hidden) closeModal(); });

  const openStatement = () => openModal(
    "Accessible Statement Preview — Dec 2026",
    '<p><strong>Account:</strong> <span class="mono">' + ACCOUNTS[currentAcct].acctNum + '</span></p>' +
    '<p><strong>Service Address:</strong> ' + ACCOUNTS[currentAcct].sub + '</p>' +
    '<p><strong>Amount Due:</strong> <span class="mono">$' + ACCOUNTS[currentAcct].balance.toFixed(2) + '</span> (Due Jan 15, 2027)</p>' +
    '<p>This tagged WCAG 2.1 AA PDF statement is generated directly from authoritative Cayenta CIS billing records with screen-reader table headers and high-contrast typography.</p>'
  );
  document.getElementById("btn-quick-receipt").addEventListener("click", openStatement);
  document.getElementById("btn-view-statement").addEventListener("click", openStatement);

  const openLeakPolicy = () => openModal(
    "CAW Leak Adjustment Policy & Online Request",
    '<p>Central Arkansas Water customers who experience an unexpected plumbing leak may qualify for a one-time bill adjustment per 12-month period once repairs are completed.</p>' +
    '<ul><li>Upload plumber invoice or parts receipt directly through MyCAW.</li><li>AMI hourly flow verification confirms continuous flow returned to 0.0 gal/hr overnight.</li><li>Adjustment credit posts automatically to Cayenta CIS upon CSR approval.</li></ul>'
  );
  document.getElementById("btn-leak-adj-modal").addEventListener("click", openLeakPolicy);
  document.getElementById("btn-open-leak-policy").addEventListener("click", openLeakPolicy);

  // Init
  renderAccount();
  renderAmiChart();
})();
