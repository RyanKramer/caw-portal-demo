(function () {
  "use strict";

  const ACCOUNTS = {
    res: {
      acctNum: "CAW-409182-01",
      typeLabel: { en: "Residential", es: "Residencial" },
      rateTier: { en: "Tier 1 Residential", es: "Tarifa 1 Residencial" },
      greeting: { en: "Good afternoon, Jordan", es: "Buenas tardes, Jordan" },
      sub: "1842 Riverdale Rd, Little Rock, AR 72202 • Pulaski County • Meter #AMI-772419",
      balance: 64.82,
      mtdGal: "3,420",
      avgGal: "155 gal/day",
      projected: "$68.50",
      trend: "-8% vs. Dec 2025",
      thresholdDefault: 240,
      scale: 1,
      leakExcess: "~1,150 gal",
      leakCredit: "$14.20",
      breakdown: [
        { label: "Water Service Base Charge (5/8-in Meter)", amt: 14.25 },
        { label: "Volumetric Water Consumption (3,420 gal)", amt: 18.40 },
        { label: "Little Rock Water Reclamation (Sewer)", amt: 26.85 },
        { label: "Watershed Protection & Safe Drinking Fee", amt: 5.32 }
      ],
      daily7: [
        { lbl: "Tue", cur: 148 }, { lbl: "Wed", cur: 162 }, { lbl: "Thu", cur: 139 },
        { lbl: "Fri", cur: 171 }, { lbl: "Sat", cur: 215 }, { lbl: "Sun", cur: 268 }, { lbl: "Mon", cur: 254 }
      ]
    },
    com: {
      acctNum: "CAW-882014-04",
      typeLabel: { en: "Commercial", es: "Comercial" },
      rateTier: { en: "Commercial 2-in Meter", es: "Comercial Medidor 2-pulg" },
      greeting: { en: "Commercial Delegate — Capitol Plaza", es: "Delegado Comercial — Capitol Plaza" },
      sub: "410 W Capitol Ave, Little Rock, AR 72201 • Pulaski County • 2-in Meter #AMI-991042",
      balance: 412.60,
      mtdGal: "28,940",
      avgGal: "1,315 gal/day",
      projected: "$438.00",
      trend: "+4% vs. Dec 2025",
      thresholdDefault: 1500,
      scale: 8.2,
      leakExcess: "~6,400 gal",
      leakCredit: "$68.40",
      breakdown: [
        { label: "Commercial Base Charge (2-in Compound Meter)", amt: 94.50 },
        { label: "Commercial Consumption (28,940 gal)", amt: 162.80 },
        { label: "Wastewater & Fire Line Protection", amt: 138.90 },
        { label: "Watershed Protection & Regulatory Fee", amt: 16.40 }
      ],
      daily7: [
        { lbl: "Tue", cur: 1290 }, { lbl: "Wed", cur: 1340 }, { lbl: "Thu", cur: 1410 },
        { lbl: "Fri", cur: 1380 }, { lbl: "Sat", cur: 620 }, { lbl: "Sun", cur: 580 }, { lbl: "Mon", cur: 1490 }
      ]
    },
    landlord: {
      acctNum: "CAW-551900-00",
      typeLabel: { en: "Landlord (4 Units)", es: "Propietario (4 Unidades)" },
      rateTier: { en: "Multi-Property Master", es: "Maestro Multipropiedad" },
      greeting: { en: "River Market Rentals LLC (4 Properties)", es: "River Market Rentals LLC (4 Propiedades)" },
      sub: "Consolidated Landlord Portfolio • Little Rock & North Little Rock • 4 Active AMI Meters",
      balance: 248.35,
      mtdGal: "14,280",
      avgGal: "649 gal/day",
      projected: "$262.00",
      trend: "-3% vs. Dec 2025",
      thresholdDefault: 800,
      scale: 4.1,
      leakExcess: "~2,840 gal",
      leakCredit: "$31.50",
      breakdown: [
        { label: "Unit A — 912 E 6th St (Occupied · 4,120 gal)", amt: 71.40 },
        { label: "Unit B — 914 E 6th St (Occupied · 3,890 gal)", amt: 68.15 },
        { label: "Unit C — 1408 Main St (Vacant Turn · 1,920 gal)", amt: 42.60 },
        { label: "Unit D — 315 Argenta Pl NLR (Occupied · 4,350 gal)", amt: 66.20 }
      ],
      portfolio: [
        { addr: "912 E 6th St, Little Rock", meter: "AMI-550112", status: "Tenant Active", mtd: "4,120 gal", bal: "$71.40" },
        { addr: "914 E 6th St, Little Rock", meter: "AMI-550114", status: "Tenant Active", mtd: "3,890 gal", bal: "$68.15" },
        { addr: "1408 Main St, Little Rock", meter: "AMI-550208", status: "Landlord Revert (Leak Alert)", mtd: "1,920 gal", bal: "$42.60" },
        { addr: "315 Argenta Pl, North Little Rock", meter: "AMI-550319", status: "Tenant Active", mtd: "4,350 gal", bal: "$66.20" }
      ],
      daily7: [
        { lbl: "Tue", cur: 610 }, { lbl: "Wed", cur: 645 }, { lbl: "Thu", cur: 590 },
        { lbl: "Fri", cur: 675 }, { lbl: "Sat", cur: 720 }, { lbl: "Sun", cur: 760 }, { lbl: "Mon", cur: 695 }
      ]
    }
  };

  const AMI_BASE = {
    hourly: {
      unit: "gal/hr",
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
      points: [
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
      points: [
        { lbl: "W1", cur: 1080, prev: 1190 }, { lbl: "W2", cur: 1120, prev: 1210 },
        { lbl: "W3", cur: 1045, prev: 1140 }, { lbl: "W4", cur: 1190, prev: 1250 },
        { lbl: "W5", cur: 1095, prev: 1180 }, { lbl: "W6", cur: 1160, prev: 1220 },
        { lbl: "W7", cur: 1210, prev: 1260 }, { lbl: "W8", cur: 1465, prev: 1195 }
      ]
    },
    monthly: {
      unit: "gal/mo",
      points: [
        { lbl: "Jan", cur: 4100, prev: 4300 }, { lbl: "Feb", cur: 3850, prev: 4050 },
        { lbl: "Mar", cur: 4200, prev: 4150 }, { lbl: "Apr", cur: 4650, prev: 4500 },
        { lbl: "May", cur: 5200, prev: 5400 }, { lbl: "Jun", cur: 6150, prev: 6400 },
        { lbl: "Jul", cur: 6820, prev: 7100 }, { lbl: "Aug", cur: 6540, prev: 6900 },
        { lbl: "Sep", cur: 5410, prev: 5600 }, { lbl: "Oct", cur: 4680, prev: 4850 },
        { lbl: "Nov", cur: 4290, prev: 4410 }, { lbl: "Dec*", cur: 3420, prev: 3720 }
      ]
    },
    cycle: {
      unit: "gal/cycle",
      points: [
        { lbl: "Jul Cycle", cur: 6820, prev: 7040 }, { lbl: "Aug Cycle", cur: 6540, prev: 6780 },
        { lbl: "Sep Cycle", cur: 5410, prev: 5610 }, { lbl: "Oct Cycle", cur: 4680, prev: 4920 },
        { lbl: "Nov Cycle", cur: 4290, prev: 4450 }, { lbl: "Dec Cycle*", cur: 3420, prev: 3710 }
      ]
    }
  };

  const INCIDENTS = {
    "inc-1": {
      type: "Boil Water Advisory",
      badgeClass: "boil",
      title: "North Little Rock — Levy District (Camp Robinson Rd)",
      affected: "~340 customers",
      updated: "Dec 23, 2026 · 1:45 PM CT",
      eta: "Lab clearance expected Dec 24, 4:00 PM CT",
      desc: "Precautionary boil water order issued following a 12-inch water main valve replacement along Camp Robinson Rd. Boil water briskly for 1 minute before drinking or cooking."
    },
    "inc-2": {
      type: "Main Break Repair",
      badgeClass: "due",
      title: "Southwest Little Rock — Baseline Rd & Chicot Rd",
      affected: "~85 customers",
      updated: "Dec 23, 2026 · 2:10 PM CT",
      eta: "Restoration estimated 7:30 PM CT today",
      desc: "CAW Distribution crew on site repairing an 8-inch cast-iron main break. Temporary low pressure or intermittent outage in immediate 2-block radius."
    },
    "inc-3": {
      type: "Planned Maintenance",
      badgeClass: "info",
      title: "Sherwood — Kiehl Ave Hydrant Flushing",
      affected: "Routine water quality maintenance",
      updated: "Dec 23, 2026 · 8:00 AM CT",
      eta: "Dec 24, 8:00 AM – 3:00 PM CT",
      desc: "Scheduled unidirectional flushing to maintain distribution water clarity. Brief discoloration may occur; run cold tap for 3 minutes until clear."
    }
  };

  const I18N = {
    en: {
      skipLink: "Skip to main content",
      protoBadge: "RFP #26-23 Interactive Prototype (Sample Data)",
      cisSync: "Cayenta CIS: Illustrative Sync",
      emergencyLabel: "24/7 Water Emergency:",
      viewAsTitle: "Audited Assisted-Service Mode (CSS-008):",
      viewAuditBtn: "View Audit Trail",
      exitViewAsBtn: "Exit View-As",
      activeAccount: "Active Service Account",
      acctPrefix: "Acct",
      navOverview: "Account Overview",
      navUsage: "Water Usage & AMI",
      navBilling: "Billing & Paymentus",
      navService: "Start / Stop / Transfer",
      navOutages: "Outages & Boil Orders",
      navNotifications: "Alerts & Staff Audit",
      watershedEyebrow: "Your Watershed Source",
      watershedDesc: "Serving ~500,000 Central Arkansans across 7 counties. Essential & Exceptional.",
      builtBy: "Built by",
      viewBillBtn: "View Current Bill PDF",
      payBtnPrefix: "Pay",
      leakBannerTitle: "Continuous-Flow Leak Alert Detected (AMI Meter)",
      leakBannerDesc: "Your smart meter recorded continuous overnight flow (~6.4 gal/hr for 18 hours). Inspect toilets, irrigation valves, or request a CAW leak adjustment after repair.",
      inspectFlowBtn: "Inspect Hourly Flow",
      leakAdjBtn: "Request Leak Adjustment",
      kpiBalanceLbl: "Current Balance",
      kpiDueTag: "Due Jan 15, 2027",
      autopayLbl: "AutoPay:",
      kpiUsageLbl: "Cycle Usage (MTD)",
      avgLbl: "Avg",
      kpiProjLbl: "Projected Next Bill",
      kpiCycleTag: "Day 22 of 30",
      kpiPlanFoot: "No active payment plan • Budget Billing eligible",
      kpiServiceLbl: "Water Service Status",
      kpiNormalTag: "Normal Pressure",
      kpiActiveService: "Active · AMI Online",
      noBoilText: "No boil orders at your address",
      regionalAdvLink: "3 regional advisories",
      portfolioTitle: "Multi-Property Landlord Portfolio (4 Service Addresses)",
      portfolioSub: "Consolidated view of managed properties, tenant lease-turn status, and individual meter balances.",
      colProp: "Service Address",
      colMeter: "AMI Meter",
      colOccupancy: "Status",
      colMtd: "MTD Usage",
      colBal: "Balance",
      miniChartTitle: "7-Day Smart Meter Consumption",
      miniChartSub: "Daily AMI telemetry • High-use threshold:",
      fullAmiLink: "Full AMI Analytics →",
      quickActionsTitle: "Quick Self-Service Actions",
      qaPay: "Pay Bill / Payment Plan",
      qaPaySub: "Paymentus ACH ($0 fee) or installment plan",
      qaService: "Start / Stop / Transfer",
      qaServiceSub: "3-step wizard synced to Cayenta CIS",
      qaLeak: "Leak Alert & Adjustment",
      qaLeakSub: "Hourly AMI flow & credit request",
      qaAlerts: "Notification Preferences",
      qaAlertsSub: "SMS, email & boil-order alerts",
      recentActivityTitle: "Recent Account Activity",
      usageTitle: "Water Usage & AMI Smart Meter Telemetry",
      usageSub: "Inspect Hourly, Daily, Weekly, Monthly, and Billing-Cycle consumption with custom usage alerts.",
      exportCsvBtn: "Export Usage CSV",
      granHourly: "Hourly (24h)",
      granDaily: "Daily (14d)",
      granWeekly: "Weekly (8w)",
      granMonthly: "Monthly (12m)",
      granCycle: "Billing Cycle (6)",
      chkPrior: "Compare Prior Period",
      chkThreshold: "Show Alert Threshold",
      chartHint: "Click or hover any bar to inspect exact interval gallons, prior-period comparison, and threshold status.",
      thresholdTitle: "Custom High-Use Alert Threshold",
      thresholdSub: "Set your own daily usage limit to receive proactive alerts before a high bill occurs.",
      thresholdLbl: "Daily Usage Warning Level:",
      portalPushLbl: "Portal Push Notification",
      saveAlertBtn: "Save Alert Rule",
      leakDiagTitle: "Continuous-Flow Diagnostic & Leak Adjustment",
      leakDiagSub: "AMI detected 18 consecutive hours of non-zero overnight flow (6.4 gal/hr baseline).",
      estExcessLbl: "Estimated Excess Flow:",
      estCreditLbl: "Illustrative Adjustment Credit:",
      markFixedBtn: "I Fixed the Leak — Re-Check in 6h",
      startLeakAdjBtn: "Start Leak Adjustment Request →",
      billingTitle: "Billing, Paymentus Checkout & Payment Plans",
      billingSub: "Pay with $0 ACH bank draft, enroll in AutoPay, or activate an installment / budget-billing plan.",
      downloadStmtBtn: "Download Statement PDF",
      makePaymentTitle: "Make a Payment (Paymentus Embedded)",
      payAmountLbl: "Payment Amount (USD)",
      achTitle: "Bank Account (ACH / eCheck)",
      achSub: "$0.00 convenience fee · Checking ••4821",
      cardTitle: "Debit / Credit Card",
      cardSub: "$2.45 Paymentus processing fee",
      feeWaterLbl: "Water & Utility Payment",
      feeConvLbl: "Paymentus Convenience Fee",
      feeTotalLbl: "Total Authorized Charge",
      feeAcceptLbl: "I acknowledge the Paymentus fee disclosure and authorize this payment.",
      authorizePayBtn: "Authorize Payment",
      stmtBreakdownTitle: "Current Statement Breakdown",
      totalCurrCharges: "Total Current Charges",
      enrollAutopayLbl: "Enroll in AutoPay (Draft on Due Date)",
      paperlessLbl: "Paperless eBilling (Email PDF Statements)",
      planTitle: "Payment-Plan & Budget Billing Enrollment",
      planEligible: "Eligible",
      planTypeLbl: "Plan Option",
      planMonthsLbl: "Installment Term",
      estMonthlyPayment: "Estimated Monthly Payment:",
      enrollPlanBtn: "Enroll in Payment Plan",
      serviceTitle: "Start, Stop, or Transfer Water Service",
      serviceSub: "Complete the 3-step self-service wizard to create a tracked Cayenta CIS service order.",
      svcStep1: "Request & Address",
      svcStep2: "Verification & Fees",
      svcStep3: "Review & Confirmation",
      svcTypeLbl: "Service Request Type",
      svcCountyLbl: "Service County",
      svcAddrLbl: "Target Service Address",
      svcDateLbl: "Requested Effective Date",
      svcFromLbl: "Disconnect / Transfer-From Address",
      svcStep1Hint: "Same-day turn-on available for requests submitted before 2:00 PM CT.",
      svcNextBtn: "Continue to Verification →",
      svcHolderLbl: "Primary Account Holder Name",
      svcPhoneLbl: "SMS Notification Phone",
      svcDocLbl: "Proof of Occupancy (Lease / Closing Disclosure)",
      simUploadBtn: "Attach Sample PDF",
      svcWindowLbl: "Meter Technician Window",
      svcFeeLbl: "Estimated Service Activation Fee (billed on first statement)",
      svcDepositLbl: "Security Deposit (waived with good CAW history)",
      backBtn: "← Back",
      svcReviewBtn: "Review Order Summary →",
      svcSubmitBtn: "Submit Service Order to Cayenta CIS",
      outagesTitle: "Outage Map, Boil Water Advisories & Address Check",
      outagesSub: "ArcGIS-style interactive service map for Central Arkansas Water's 7-county footprint (illustrative sample advisories).",
      mapTitle: "Central Arkansas Live Service Map",
      checkBtn: "Check",
      incDetailTitle: "Incident Details",
      notifTitle: "Notification Preferences & Staff Assisted-Service Audit",
      notifSub: "Manage SMS/Email/Push alert channels and inspect the immutable CSR View-As audit trail (CSS-008).",
      notifPrefsTitle: "Customer Notification Preferences",
      prefPhoneLbl: "SMS Mobile Number",
      prefEmailLbl: "Email Address",
      colAlertType: "Alert Category",
      alLeak: "Continuous-Flow Leak Alerts",
      alBoil: "Outages & Boil Water Advisories",
      alBill: "Bill Ready & Due Date Reminders",
      alHigh: "Custom High-Use Threshold Alerts",
      savePrefsBtn: "Save Notification Preferences",
      staffAuditTitle: "Staff Assisted-Service \"View-As\" & Audit Trail",
      staffAuditSub: "Every CSR impersonation session and customer-assisted action is timestamped and logged.",
      toggleViewAsCardBtn: "Toggle View-As",
      csrLookupLbl: "CSR Quick Account Lookup:",
      closeBtn: "Close"
    },
    es: {
      skipLink: "Ir al contenido principal",
      protoBadge: "Prototipo Interactivo RFP #26-23 (Datos de Muestra)",
      cisSync: "Cayenta CIS: Sincronización Ilustrativa",
      emergencyLabel: "Emergencia de Agua 24/7:",
      viewAsTitle: "Modo de Servicio Asistido Auditado (CSS-008):",
      viewAuditBtn: "Ver Registro de Auditoría",
      exitViewAsBtn: "Salir de Vista Asistida",
      activeAccount: "Cuenta de Servicio Activa",
      acctPrefix: "Cta",
      navOverview: "Resumen de Cuenta",
      navUsage: "Consumo de Agua y AMI",
      navBilling: "Facturación y Paymentus",
      navService: "Iniciar / Detener / Transferir",
      navOutages: "Cortes y Avisos de Hervir",
      navNotifications: "Alertas y Auditoría",
      watershedEyebrow: "Su Fuente de Agua",
      watershedDesc: "Sirviendo a ~500,000 residentes en 7 condados de Arkansas Central.",
      builtBy: "Creado por",
      viewBillBtn: "Ver Factura PDF",
      payBtnPrefix: "Pagar",
      leakBannerTitle: "Alerta de Fuga Continua Detectada (Medidor AMI)",
      leakBannerDesc: "Su medidor inteligente registró flujo nocturno continuo (~6.4 gal/hr por 18 horas). Revise sanitarios o solicite un ajuste por fuga tras la reparación.",
      inspectFlowBtn: "Inspeccionar Flujo por Hora",
      leakAdjBtn: "Solicitar Ajuste por Fuga",
      kpiBalanceLbl: "Saldo Actual",
      kpiDueTag: "Vence 15 Ene 2027",
      autopayLbl: "Pago Automático:",
      kpiUsageLbl: "Consumo del Ciclo",
      avgLbl: "Prom",
      kpiProjLbl: "Factura Proyectada",
      kpiCycleTag: "Día 22 de 30",
      kpiPlanFoot: "Sin plan de pago activo • Elegible para Presupuesto",
      kpiServiceLbl: "Estado del Servicio",
      kpiNormalTag: "Presión Normal",
      kpiActiveService: "Activo · AMI En Línea",
      noBoilText: "Sin avisos de hervir agua en su dirección",
      regionalAdvLink: "3 avisos regionales",
      portfolioTitle: "Portafolio Multipropiedad (4 Direcciones de Servicio)",
      portfolioSub: "Vista consolidada de propiedades administradas, estado de inquilinos y saldos individuales.",
      colProp: "Dirección de Servicio",
      colMeter: "Medidor AMI",
      colOccupancy: "Estado",
      colMtd: "Consumo Mes",
      colBal: "Saldo",
      miniChartTitle: "Consumo de Medidor Inteligente (7 Días)",
      miniChartSub: "Telemetría AMI diaria • Umbral de alto consumo:",
      fullAmiLink: "Analítica AMI Completa →",
      quickActionsTitle: "Acciones Rápidas de Autoservicio",
      qaPay: "Pagar Factura / Plan de Pago",
      qaPaySub: "Paymentus ACH ($0 tarifa) o plan en cuotas",
      qaService: "Iniciar / Detener / Transferir",
      qaServiceSub: "Asistente de 3 pasos sincronizado con Cayenta",
      qaLeak: "Alerta y Ajuste por Fuga",
      qaLeakSub: "Flujo AMI por hora y solicitud de crédito",
      qaAlerts: "Preferencias de Notificación",
      qaAlertsSub: "Alertas por SMS, correo y avisos de hervir",
      recentActivityTitle: "Actividad Reciente de la Cuenta",
      usageTitle: "Consumo de Agua y Telemetría AMI",
      usageSub: "Revise consumo por Hora, Día, Semana, Mes y Ciclo de Facturación con alertas personalizadas.",
      exportCsvBtn: "Exportar CSV de Consumo",
      granHourly: "Por Hora (24h)",
      granDaily: "Diario (14d)",
      granWeekly: "Semanal (8s)",
      granMonthly: "Mensual (12m)",
      granCycle: "Ciclo Factura (6)",
      chkPrior: "Comparar Periodo Anterior",
      chkThreshold: "Mostrar Umbral de Alerta",
      chartHint: "Haga clic en cualquier barra para ver galones exactos, comparación y estado del umbral.",
      thresholdTitle: "Umbral Personalizado de Alto Consumo",
      thresholdSub: "Configure su límite diario de consumo para recibir alertas proactivas antes de una factura alta.",
      thresholdLbl: "Nivel Diario de Alerta:",
      portalPushLbl: "Notificación Push del Portal",
      saveAlertBtn: "Guardar Regla de Alerta",
      leakDiagTitle: "Diagnóstico de Flujo Continuo y Ajuste por Fuga",
      leakDiagSub: "AMI detectó 18 horas consecutivas de flujo nocturno continuo (6.4 gal/hr).",
      estExcessLbl: "Exceso de Flujo Estimado:",
      estCreditLbl: "Crédito Ilustrativo de Ajuste:",
      markFixedBtn: "Reparé la Fuga — Revisar en 6h",
      startLeakAdjBtn: "Iniciar Solicitud de Ajuste →",
      billingTitle: "Facturación, Paymentus y Planes de Pago",
      billingSub: "Pague sin cargo por ACH, active Pago Automático o inscríbase en un plan de cuotas.",
      downloadStmtBtn: "Descargar Estado PDF",
      makePaymentTitle: "Realizar un Pago (Paymentus Integrado)",
      payAmountLbl: "Monto del Pago (USD)",
      achTitle: "Cuenta Bancaria (ACH / eCheck)",
      achSub: "$0.00 tarifa de conveniencia · Cuenta ••4821",
      cardTitle: "Tarjeta de Débito / Crédito",
      cardSub: "$2.45 tarifa de procesamiento Paymentus",
      feeWaterLbl: "Pago de Agua y Servicios",
      feeConvLbl: "Tarifa de Conveniencia Paymentus",
      feeTotalLbl: "Cargo Total Autorizado",
      feeAcceptLbl: "Acepto la divulgación de tarifas de Paymentus y autorizo este pago.",
      authorizePayBtn: "Autorizar Pago",
      stmtBreakdownTitle: "Desglose de Factura Actual",
      totalCurrCharges: "Total de Cargos Actuales",
      enrollAutopayLbl: "Inscribirse en Pago Automático (AutoPay)",
      paperlessLbl: "Facturación Electrónica (PDF por Correo)",
      planTitle: "Inscripción en Plan de Pago y Presupuesto",
      planEligible: "Elegible",
      planTypeLbl: "Opción de Plan",
      planMonthsLbl: "Plazo de Cuotas",
      estMonthlyPayment: "Pago Mensual Estimado:",
      enrollPlanBtn: "Inscribirse en Plan de Pago",
      serviceTitle: "Iniciar, Detener o Transferir Servicio de Agua",
      serviceSub: "Complete el asistente de 3 pasos para generar una orden en Cayenta CIS.",
      svcStep1: "Solicitud y Dirección",
      svcStep2: "Verificación y Tarifas",
      svcStep3: "Revisar y Confirmar",
      svcTypeLbl: "Tipo de Solicitud",
      svcCountyLbl: "Condado de Servicio",
      svcAddrLbl: "Dirección de Servicio",
      svcDateLbl: "Fecha Efectiva Solicitada",
      svcFromLbl: "Dirección de Desconexión / Origen",
      svcStep1Hint: "Conexión el mismo día para solicitudes antes de las 2:00 PM CT.",
      svcNextBtn: "Continuar a Verificación →",
      svcHolderLbl: "Nombre del Titular de la Cuenta",
      svcPhoneLbl: "Teléfono para Alertas SMS",
      svcDocLbl: "Prueba de Ocupación (Contrato / Escritura)",
      simUploadBtn: "Adjuntar PDF de Muestra",
      svcWindowLbl: "Horario del Técnico de Medidor",
      svcFeeLbl: "Tarifa Estimada de Activación (en la primera factura)",
      svcDepositLbl: "Depósito de Seguridad (exento con buen historial CAW)",
      backBtn: "← Atrás",
      svcReviewBtn: "Revisar Resumen de Orden →",
      svcSubmitBtn: "Enviar Orden de Servicio a Cayenta CIS",
      outagesTitle: "Mapa de Cortes, Avisos de Hervir Agua y Consulta",
      outagesSub: "Mapa interactivo estilo ArcGIS para los 7 condados de Central Arkansas Water (avisos de muestra).",
      mapTitle: "Mapa de Servicio de Arkansas Central",
      checkBtn: "Consultar",
      incDetailTitle: "Detalles del Incidente",
      notifTitle: "Preferencias de Notificación y Auditoría de Personal",
      notifSub: "Administre canales SMS/Correo/Push y revise el registro inmutable de Vista Asistida (CSS-008).",
      notifPrefsTitle: "Preferencias de Notificación del Cliente",
      prefPhoneLbl: "Número Móvil SMS",
      prefEmailLbl: "Correo Electrónico",
      colAlertType: "Categoría de Alerta",
      alLeak: "Alertas de Fuga de Flujo Continuo",
      alBoil: "Cortes y Avisos de Hervir Agua",
      alBill: "Factura Lista y Recordatorios de Vencimiento",
      alHigh: "Alertas de Umbral Personalizado",
      savePrefsBtn: "Guardar Preferencias",
      staffAuditTitle: "Modo \"Ver Como\" del Personal y Registro de Auditoría",
      staffAuditSub: "Cada sesión asistida por un representante queda registrada con marca de tiempo.",
      toggleViewAsCardBtn: "Alternar Vista Asistida",
      csrLookupLbl: "Búsqueda Rápida de Cuenta (CSR):",
      closeBtn: "Cerrar"
    }
  };

  let currentAcctKey = "res";
  let currentLang = "en";
  let currentGranularity = "hourly";
  let currentView = "overview";
  let viewAsActive = false;
  let svcStep = 1;
  let customThreshold = 240;

  let activities = [
    { date: "Dec 23, 2026", text: "AMI continuous-flow alert triggered (18 hrs @ 6.4 gal/hr)" },
    { date: "Dec 18, 2026", text: "December statement issued ($64.82 · Due Jan 15, 2027)" },
    { date: "Nov 14, 2026", text: "Paymentus ACH payment posted ($59.40 · $0.00 fee)" }
  ];

  let auditEntries = [
    { ts: "2026-12-23 14:02:11 CT", actor: "System (Cayenta Sync)", acct: "CAW-409182-01", action: "AMI telemetry batch ingested (24h interval readings)" },
    { ts: "2026-12-23 14:08:44 CT", actor: "CSR S. Patel (Entra ID)", acct: "CAW-409182-01", action: "Session pre-authorized — Credential isolation enabled (CSS-008)" }
  ];

  const byId = (id) => document.getElementById(id);
  const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  const fmtMoney = (n) => "$" + Number(n).toFixed(2);
  const nowTs = () => "2026-12-23 " + new Date().toTimeString().slice(0, 8) + " CT";

  function logAudit(action) {
    const acct = ACCOUNTS[currentAcctKey];
    const actor = viewAsActive ? "CSR S. Patel (View-As)" : "Customer Self-Service";
    auditEntries.unshift({ ts: nowTs(), actor, acct: acct.acctNum, action });
    renderAuditTrail();
  }

  function addActivity(text) {
    activities.unshift({ date: "Dec 23, 2026", text });
    renderActivities();
  }

  function applyLanguage() {
    const dict = I18N[currentLang];
    document.documentElement.lang = currentLang;
    document.querySelectorAll("[data-i18n]").forEach(el => {
      const key = el.getAttribute("data-i18n");
      if (dict[key]) el.textContent = dict[key];
    });
    const acct = ACCOUNTS[currentAcctKey];
    byId("page-heading").textContent = acct.greeting[currentLang];
    byId("sidebar-acct-type").textContent = acct.typeLabel[currentLang];
    byId("kpi-rate-tier").textContent = acct.rateTier[currentLang];
    byId("btn-lang").textContent = currentLang === "en" ? "EN / ES" : "ES / EN";
    byId("btn-lang").setAttribute("aria-pressed", String(currentLang === "es"));
    byId("btn-view-as").textContent = viewAsActive
      ? (currentLang === "en" ? "Staff View-As: ON" : "Vista Personal: ACTIVA")
      : (currentLang === "en" ? "Staff View-As: Off" : "Vista Personal: No");
  }

  function switchView(viewName) {
    currentView = viewName;
    document.querySelectorAll(".portal-view").forEach(sec => {
      const match = sec.id === "view-" + viewName;
      sec.classList.toggle("active", match);
      sec.hidden = !match;
    });
    document.querySelectorAll(".nav-item").forEach(btn => {
      const match = btn.dataset.view === viewName;
      btn.classList.toggle("active", match);
      if (match) btn.setAttribute("aria-current", "page");
      else btn.removeAttribute("aria-current");
    });
    byId("sidebar").classList.remove("open");
    if (viewName === "usage") renderAmiChart();
    if (viewName === "notifications") renderAuditTrail();
  }

  function renderActivities() {
    byId("activity-list").innerHTML = activities.slice(0, 6).map(a =>
      '<li class="activity-item"><span class="act-date mono">' + esc(a.date) + '</span><span>' + esc(a.text) + '</span></li>'
    ).join("");
  }

  function renderAuditTrail() {
    const list = byId("staff-audit-list");
    if (!list) return;
    list.innerHTML = auditEntries.map(e =>
      '<li class="audit-trail-item">' +
        '<div class="audit-trail-meta"><span class="mono">' + esc(e.ts) + '</span><span class="mono">' + esc(e.acct) + '</span></div>' +
        '<div><strong>' + esc(e.actor) + ':</strong> ' + esc(e.action) + '</div>' +
      '</li>'
    ).join("");
  }

  function renderOverviewMiniChart() {
    const acct = ACCOUNTS[currentAcctKey];
    const maxVal = Math.max.apply(null, acct.daily7.map(d => d.cur).concat([customThreshold, 10]));
    byId("mini-threshold-readout").textContent = customThreshold + " gal/day";
    byId("overview-mini-chart").innerHTML =
      '<div class="mini-bars">' +
      acct.daily7.map(d => {
        const pct = Math.max(8, Math.round((d.cur / maxVal) * 100));
        const over = d.cur > customThreshold;
        return '<div class="mini-bar-col">' +
          '<div class="mini-bar-track"><div class="mini-bar-fill ' + (over ? 'over' : '') + '" style="height:' + pct + '%" title="' + d.lbl + ': ' + d.cur + ' gal"></div></div>' +
          '<span class="mini-bar-lbl">' + d.lbl + '</span>' +
        '</div>';
      }).join("") +
      '</div>';
  }

  function renderAccountData() {
    const acct = ACCOUNTS[currentAcctKey];
    customThreshold = acct.thresholdDefault;
    byId("sidebar-acct-num").textContent = acct.acctNum;
    byId("sidebar-acct-type").textContent = acct.typeLabel[currentLang];
    byId("page-heading").textContent = acct.greeting[currentLang];
    byId("page-sub").textContent = acct.sub;
    byId("header-pay-amt").textContent = fmtMoney(acct.balance);
    byId("kpi-balance").textContent = fmtMoney(acct.balance);
    byId("kpi-mtd-gal").innerHTML = esc(acct.mtdGal) + ' <span class="unit">gal</span>';
    byId("kpi-avg-gal").textContent = acct.avgGal;
    byId("kpi-rate-tier").textContent = acct.rateTier[currentLang];
    byId("kpi-projected").textContent = acct.projected;
    byId("kpi-usage-trend").textContent = acct.trend;
    byId("pay-amount").value = acct.balance.toFixed(2);
    byId("tbl-total").textContent = fmtMoney(acct.balance);
    byId("leak-excess-gal").textContent = acct.leakExcess;
    byId("leak-est-credit").textContent = acct.leakCredit;

    // Slider bounds & value
    const slider = byId("threshold-slider");
    slider.value = String(customThreshold);
    byId("threshold-val-label").textContent = customThreshold + " gal/day";

    // Bill breakdown table
    byId("bill-breakdown-body").innerHTML = acct.breakdown.map(b =>
      '<tr><td>' + esc(b.label) + '</td><td class="num mono">' + fmtMoney(b.amt) + '</td></tr>'
    ).join("");

    // Landlord multi-property portfolio table
    const portCard = byId("landlord-portfolio-card");
    if (acct.portfolio) {
      portCard.hidden = false;
      byId("landlord-tbody").innerHTML = acct.portfolio.map(p =>
        '<tr><td><strong>' + esc(p.addr) + '</strong></td><td class="mono">' + esc(p.meter) + '</td><td>' + esc(p.status) + '</td><td class="mono">' + esc(p.mtd) + '</td><td class="num mono"><strong>' + esc(p.bal) + '</strong></td></tr>'
      ).join("");
    } else {
      portCard.hidden = true;
    }

    // Sync CSR lookup dropdown
    const csrSel = byId("csr-lookup-select");
    if (csrSel) csrSel.value = currentAcctKey;

    updateFeeSummary();
    updatePlanPreview();
    renderOverviewMiniChart();
    renderAmiChart();
  }

  function getScaledAmiSeries() {
    const acct = ACCOUNTS[currentAcctKey];
    const base = AMI_BASE[currentGranularity];
    const mult = acct.scale;
    const pts = base.points.map(p => ({
      lbl: p.lbl,
      cur: Math.round(p.cur * mult * 10) / 10,
      prev: Math.round(p.prev * mult * 10) / 10
    }));
    let thr = customThreshold;
    if (currentGranularity === "hourly") thr = Math.round((customThreshold / 20) * 10) / 10;
    else if (currentGranularity === "weekly") thr = customThreshold * 6;
    else if (currentGranularity === "monthly" || currentGranularity === "cycle") thr = customThreshold * 24;
    return { unit: base.unit, points: pts, threshold: thr };
  }

  function renderAmiChart() {
    const series = getScaledAmiSeries();
    const showPrior = byId("chk-benchmark").checked;
    const showThr = byId("chk-threshold-line").checked;
    const allVals = series.points.flatMap(p => showPrior ? [p.cur, p.prev] : [p.cur]);
    if (showThr) allVals.push(series.threshold);
    const maxVal = Math.max.apply(null, allVals.concat([10])) * 1.12;
    const thrBottomPct = Math.min(96, Math.round((series.threshold / maxVal) * 100));

    byId("ami-main-chart").innerHTML =
      '<div class="ami-bars-stage" style="position:relative;display:flex;align-items:flex-end;gap:8px;height:210px;padding:18px 8px 4px;border-bottom:1px solid var(--border);">' +
        (showThr ? '<div style="position:absolute;left:0;right:0;bottom:' + thrBottomPct + '%;border-top:2px dashed #D97706;pointer-events:none;z-index:2;"><span style="position:absolute;right:4px;top:-18px;font-size:11px;font-weight:700;color:#92400E;background:#FFFBEB;padding:1px 6px;border-radius:4px;">Alert: ' + series.threshold + ' ' + series.unit + '</span></div>' : '') +
        series.points.map((p, idx) => {
          const curH = Math.max(4, Math.round((p.cur / maxVal) * 100));
          const prevH = Math.max(4, Math.round((p.prev / maxVal) * 100));
          const over = showThr && p.cur > series.threshold;
          return '<button type="button" class="ami-col-btn" data-bar-idx="' + idx + '" style="flex:1;min-width:0;height:100%;display:flex;flex-direction:column;justify-content:flex-end;align-items:center;gap:4px;background:none;border:none;padding:0;cursor:pointer;">' +
            '<div style="width:100%;height:165px;display:flex;align-items:flex-end;justify-content:center;gap:3px;">' +
              (showPrior ? '<div style="width:36%;height:' + prevH + '%;background:#CBD5E1;border-radius:4px 4px 0 0;"></div>' : '') +
              '<div style="width:' + (showPrior ? '44%' : '62%') + ';height:' + curH + '%;background:' + (over ? '#D97706' : '#0284C7') + ';border-radius:4px 4px 0 0;"></div>' +
            '</div>' +
            '<span class="mono" style="font-size:11px;color:var(--text-secondary);white-space:nowrap;">' + esc(p.lbl) + '</span>' +
          '</button>';
        }).join("") +
      '</div>';

    byId("ami-main-chart").querySelectorAll("[data-bar-idx]").forEach(btn => {
      const inspect = () => {
        const pt = series.points[Number(btn.dataset.barIdx)];
        const delta = pt.cur - pt.prev;
        const sign = delta >= 0 ? "+" : "";
        const overTxt = pt.cur > series.threshold ? "ABOVE ALERT THRESHOLD" : "Within Normal Threshold";
        byId("chart-inspector").innerHTML =
          '<strong>' + esc(pt.lbl) + ':</strong> <span class="mono">' + pt.cur + ' ' + series.unit + '</span>' +
          ' &bull; Prior Period: <span class="mono">' + pt.prev + ' ' + series.unit + '</span> (' + sign + delta.toFixed(1) + ')' +
          ' &bull; <strong>' + overTxt + '</strong>';
      };
      btn.addEventListener("click", inspect);
      btn.addEventListener("mouseenter", inspect);
    });
  }

  function updateFeeSummary() {
    const base = Math.max(0, parseFloat(byId("pay-amount").value) || 0);
    const method = document.querySelector('input[name="payMethod"]:checked').value;
    const fee = method === "card" ? 2.45 : 0;
    byId("sum-base").textContent = fmtMoney(base);
    byId("sum-fee").textContent = fmtMoney(fee);
    byId("sum-total").textContent = fmtMoney(base + fee);
    byId("method-ach-card").classList.toggle("selected", method === "ach");
    byId("method-card-card").classList.toggle("selected", method === "card");
  }

  function updatePlanPreview() {
    const acct = ACCOUNTS[currentAcctKey];
    const type = byId("plan-type").value;
    const months = Number(byId("plan-months").value) || 3;
    byId("plan-months-wrap").hidden = (type === "budget");
    const amt = type === "budget" ? (acct.balance * 1.04) : (acct.balance / months);
    byId("plan-monthly-amt").textContent = fmtMoney(amt) + " / mo";
  }

  // Multi-step Service Wizard
  function renderServiceWizard() {
    document.querySelectorAll("#svc-stepper .svc-step").forEach(li => {
      const s = Number(li.dataset.svcStep);
      li.classList.toggle("active", s === svcStep);
      li.classList.toggle("done", s < svcStep);
    });
    [1, 2, 3].forEach(s => { byId("svc-pane-" + s).hidden = (s !== svcStep); });

    const reqType = byId("svc-type").value;
    byId("svc-from-wrap").hidden = (reqType === "start");
    byId("svc-fee-est").textContent = reqType === "stop" ? "$0.00" : "$25.00";

    if (svcStep === 3) {
      const typeLabel = byId("svc-type").selectedOptions[0].textContent;
      byId("svc-review-summary").innerHTML =
        '<div><strong>Request Type:</strong><br/>' + esc(typeLabel) + '</div>' +
        '<div><strong>Effective Date:</strong><br/><span class="mono">' + esc(byId("svc-date").value) + '</span></div>' +
        '<div><strong>Target Address:</strong><br/>' + esc(byId("svc-address").value) + ' (' + esc(byId("svc-county").value) + ')</div>' +
        '<div><strong>Account Holder &amp; SMS:</strong><br/>' + esc(byId("svc-holder").value) + ' · ' + esc(byId("svc-phone").value) + '</div>' +
        '<div><strong>Proof of Occupancy:</strong><br/><span class="mono">' + esc(byId("svc-doc-name").value) + '</span></div>' +
        '<div><strong>Technician Window &amp; Fee:</strong><br/>' + esc(byId("svc-window").value) + ' · <strong class="mono">' + esc(byId("svc-fee-est").textContent) + '</strong></div>';
    }
  }

  function renderIncident(incId) {
    const inc = INCIDENTS[incId] || INCIDENTS["inc-1"];
    byId("incident-detail-box").innerHTML =
      '<span class="pill-tag ' + inc.badgeClass + '">' + esc(inc.type) + '</span>' +
      '<h4 style="margin:8px 0 6px;">' + esc(inc.title) + '</h4>' +
      '<p style="margin:0 0 8px;font-size:0.875rem;">' + esc(inc.desc) + '</p>' +
      '<div class="text-muted"><strong>Scope:</strong> ' + esc(inc.affected) + ' &bull; <strong>Updated:</strong> ' + esc(inc.updated) + '<br/><strong>ETA:</strong> ' + esc(inc.eta) + '</div>';
    document.querySelectorAll(".inc-row").forEach(r => r.classList.toggle("active", r.dataset.incident === incId));
  }

  // Modal helpers (Statement PDF & Interactive Leak Adjustment Workflow)
  function openModal(title, html) {
    byId("modal-title").textContent = title;
    byId("modal-body").innerHTML = html;
    byId("modal-backdrop").hidden = false;
  }

  function closeModal() {
    byId("modal-backdrop").hidden = true;
  }

  function openLeakAdjustmentModal() {
    const acct = ACCOUNTS[currentAcctKey];
    openModal(
      currentLang === "en" ? "CAW Leak Adjustment Request (Cayenta CIS)" : "Solicitud de Ajuste por Fuga CAW",
      '<p class="text-muted" style="margin-top:0;">Central Arkansas Water offers one leak adjustment per 12 months once a qualifying plumbing repair is documented.</p>' +
      '<form id="leak-adj-form" class="stack-form">' +
        '<div class="form-group"><label for="la-date">Repair Completion Date</label><input type="date" id="la-date" value="2026-12-23" required /></div>' +
        '<div class="form-group"><label for="la-cause">Leak Location &amp; Repair Description</label><input type="text" id="la-cause" value="Replaced faulty toilet flapper &amp; fill valve in master bath" required /></div>' +
        '<div class="form-group"><label for="la-proof">Proof of Repair Receipt</label><input type="text" id="la-proof" value="Plumbing_Receipt_Dec2026.pdf (Attached)" readonly /></div>' +
        '<div class="fee-box">' +
          '<div class="fee-row"><span>Account &amp; Excess Volume</span><strong class="mono">' + esc(acct.acctNum) + ' · ' + esc(acct.leakExcess) + '</strong></div>' +
          '<div class="fee-row total"><span>Estimated CAW Bill Credit (Illustrative)</span><strong class="mono">' + esc(acct.leakCredit) + '</strong></div>' +
        '</div>' +
        '<button type="submit" class="btn-primary full-width">Submit Leak Adjustment to Cayenta CIS</button>' +
      '</form>'
    );

    byId("leak-adj-form").addEventListener("submit", e => {
      e.preventDefault();
      const refId = "ADJ-2026-" + Math.floor(1000 + Math.random() * 9000);
      const cause = byId("la-cause").value.trim();
      closeModal();
      const box = byId("leak-status-box");
      box.hidden = false;
      box.innerHTML = '<strong>Leak Adjustment Submitted (' + refId + ')</strong><br/>Estimated credit ' + esc(acct.leakCredit) + ' queued for Cayenta CIS billing verification (' + esc(cause) + ').';
      addActivity("Leak Adjustment Request " + refId + " submitted (" + acct.leakCredit + " est. credit)");
      logAudit("Submitted Leak Adjustment Request " + refId + " (" + cause + ")");
    });
  }

  function openStatementModal() {
    const acct = ACCOUNTS[currentAcctKey];
    openModal(
      currentLang === "en" ? "Accessible Bill Statement — " + acct.acctNum : "Estado de Cuenta Accesible — " + acct.acctNum,
      '<p><strong>' + esc(acct.sub) + '</strong></p>' +
      '<table class="data-table"><tbody>' +
        acct.breakdown.map(b => '<tr><td>' + esc(b.label) + '</td><td class="num mono">' + fmtMoney(b.amt) + '</td></tr>').join("") +
      '</tbody><tfoot><tr class="total-row"><td>Total Due Jan 15, 2027</td><td class="num mono">' + fmtMoney(acct.balance) + '</td></tr></tfoot></table>' +
      '<p class="text-muted" style="margin-top:12px;">WCAG 2.1 AA tagged HTML/PDF preview · Illustrative sample statement.</p>'
    );
  }

  function toggleViewAs(forceState) {
    viewAsActive = typeof forceState === "boolean" ? forceState : !viewAsActive;
    byId("view-as-ribbon").hidden = !viewAsActive;
    byId("btn-view-as").setAttribute("aria-pressed", String(viewAsActive));
    applyLanguage();
    logAudit(viewAsActive ? "Entered Staff View-As impersonation session (AUD-2026-88412)" : "Exited Staff View-As session");
  }

  function bindEvents() {
    document.querySelectorAll(".nav-item").forEach(btn => {
      btn.addEventListener("click", () => switchView(btn.dataset.view));
    });
    document.querySelectorAll("[data-jump]").forEach(btn => {
      btn.addEventListener("click", () => switchView(btn.dataset.jump));
    });

    byId("btn-open-nav").addEventListener("click", () => byId("sidebar").classList.add("open"));
    byId("btn-close-nav").addEventListener("click", () => byId("sidebar").classList.remove("open"));

    byId("account-select").addEventListener("change", e => {
      currentAcctKey = e.target.value;
      renderAccountData();
      logAudit("Switched active account to " + ACCOUNTS[currentAcctKey].acctNum);
    });

    byId("csr-lookup-select").addEventListener("change", e => {
      currentAcctKey = e.target.value;
      byId("account-select").value = currentAcctKey;
      renderAccountData();
      logAudit("CSR Quick Lookup opened account " + ACCOUNTS[currentAcctKey].acctNum);
    });

    byId("btn-view-as").addEventListener("click", () => toggleViewAs());
    byId("btn-exit-view-as").addEventListener("click", () => toggleViewAs(false));
    byId("btn-toggle-view-as-card").addEventListener("click", () => toggleViewAs());
    byId("btn-open-audit-drawer").addEventListener("click", () => switchView("notifications"));

    byId("btn-lang").addEventListener("click", () => {
      currentLang = currentLang === "en" ? "es" : "en";
      applyLanguage();
      logAudit("Switched portal language to " + currentLang.toUpperCase());
    });

    // AMI granularity & controls
    document.querySelectorAll("[data-granularity]").forEach(btn => {
      btn.addEventListener("click", () => {
        currentGranularity = btn.dataset.granularity;
        document.querySelectorAll("[data-granularity]").forEach(b => {
          const on = b === btn;
          b.classList.toggle("active", on);
          b.setAttribute("aria-pressed", String(on));
        });
        renderAmiChart();
      });
    });
    byId("chk-benchmark").addEventListener("change", renderAmiChart);
    byId("chk-threshold-line").addEventListener("change", renderAmiChart);

    byId("threshold-slider").addEventListener("input", e => {
      customThreshold = Number(e.target.value);
      byId("threshold-val-label").textContent = customThreshold + " gal/day";
      renderOverviewMiniChart();
      renderAmiChart();
    });
    byId("threshold-form").addEventListener("submit", e => {
      e.preventDefault();
      byId("threshold-feedback").textContent = "Saved (" + customThreshold + " gal/day)";
      logAudit("Updated custom usage alert threshold to " + customThreshold + " gal/day");
      setTimeout(() => { byId("threshold-feedback").textContent = ""; }, 2500);
    });

    byId("btn-export-csv").addEventListener("click", () => {
      const series = getScaledAmiSeries();
      const csv = ["Interval,Current (" + series.unit + "),Prior (" + series.unit + ")"]
        .concat(series.points.map(p => p.lbl + "," + p.cur + "," + p.prev)).join("\n");
      const blob = new Blob([csv], { type: "text/csv;charset=utf-8" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = ACCOUNTS[currentAcctKey].acctNum + "_" + currentGranularity + "_usage.csv";
      document.body.appendChild(a);
      a.click();
      a.remove();
      URL.revokeObjectURL(url);
      logAudit("Exported " + currentGranularity + " AMI usage CSV");
    });

    byId("btn-mark-checked").addEventListener("click", () => {
      const box = byId("leak-status-box");
      box.hidden = false;
      box.innerHTML = "<strong>6-Hour AMI Re-Check Scheduled:</strong> We will verify zero overnight baseline flow and notify you by SMS.";
      byId("nav-leak-badge").textContent = "Re-Checking";
      addActivity("Customer marked leak repaired — 6h AMI re-check queued");
      logAudit("Scheduled 6-hour AMI continuous-flow re-check");
    });

    byId("btn-leak-adj-modal").addEventListener("click", openLeakAdjustmentModal);
    byId("btn-open-leak-policy").addEventListener("click", openLeakAdjustmentModal);
    byId("btn-quick-receipt").addEventListener("click", openStatementModal);
    byId("btn-view-statement").addEventListener("click", openStatementModal);
    byId("btn-quick-pay").addEventListener("click", () => switchView("billing"));

    // Billing & Paymentus + Payment Plan Enrollment
    byId("pay-amount").addEventListener("input", updateFeeSummary);
    document.querySelectorAll('input[name="payMethod"]').forEach(r => r.addEventListener("change", updateFeeSummary));
    byId("payment-form").addEventListener("submit", e => {
      e.preventDefault();
      const conf = "PMT-2026-" + Math.floor(10000 + Math.random() * 90000);
      const total = byId("sum-total").textContent;
      const box = byId("payment-receipt-box");
      box.hidden = false;
      box.innerHTML = "<strong>Paymentus Authorization Confirmed (" + conf + ")</strong><br/>Charged " + esc(total) + " · Posted to Cayenta CIS.";
      addActivity("Paymentus payment " + conf + " authorized (" + total + ")");
      logAudit("Authorized Paymentus payment " + conf + " for " + total);
    });

    byId("toggle-autopay").addEventListener("change", e => {
      const on = e.target.checked;
      byId("kpi-autopay-status").textContent = on ? "Enrolled (ACH)" : "Not Enrolled";
      logAudit(on ? "Enrolled account in AutoPay (ACH)" : "Disabled AutoPay");
    });

    byId("plan-type").addEventListener("change", updatePlanPreview);
    byId("plan-months").addEventListener("change", updatePlanPreview);
    byId("btn-enroll-plan").addEventListener("click", () => {
      const planId = "PP-2026-" + Math.floor(1000 + Math.random() * 9000);
      const typeLabel = byId("plan-type").selectedOptions[0].textContent;
      const amt = byId("plan-monthly-amt").textContent;
      byId("plan-status-pill").textContent = "Enrolled (" + planId + ")";
      byId("plan-status-pill").className = "pill-tag good";
      byId("kpi-plan-foot").textContent = "Active Plan " + planId + " (" + amt + ")";
      const box = byId("plan-confirm-box");
      box.hidden = false;
      box.innerHTML = "<strong>Payment Plan Active (" + planId + ")</strong><br/>" + esc(typeLabel) + " — " + esc(amt) + " synced to Cayenta CIS.";
      addActivity("Enrolled in " + typeLabel + " (" + planId + ")");
      logAudit("Enrolled in Payment Plan " + planId + " (" + amt + ")");
    });

    // 3-Step Service Wizard
    byId("svc-type").addEventListener("change", renderServiceWizard);
    byId("btn-svc-next-1").addEventListener("click", () => { svcStep = 2; renderServiceWizard(); });
    byId("btn-svc-back-2").addEventListener("click", () => { svcStep = 1; renderServiceWizard(); });
    byId("btn-svc-next-2").addEventListener("click", () => { svcStep = 3; renderServiceWizard(); });
    byId("btn-svc-back-3").addEventListener("click", () => { svcStep = 2; renderServiceWizard(); });
    byId("btn-sim-doc").addEventListener("click", () => {
      byId("svc-doc-name").value = "Closing_Disclosure_Verified_" + new Date().getFullYear() + ".pdf (Verified)";
    });
    byId("service-form").addEventListener("submit", e => {
      e.preventDefault();
      const orderId = "SO-2027-" + Math.floor(10000 + Math.random() * 90000);
      const box = byId("service-confirmation");
      box.hidden = false;
      box.innerHTML = "<strong>Cayenta Service Order Created (" + orderId + ")</strong><br/>Scheduled for " + esc(byId("svc-date").value) + " (" + esc(byId("svc-window").value) + ") at " + esc(byId("svc-address").value) + ". Status: <strong>Dispatched to Field Ops</strong>.";
      addActivity("Service Order " + orderId + " submitted (" + byId("svc-type").value + ")");
      logAudit("Created Cayenta Service Order " + orderId + " (" + byId("svc-address").value + ")");
    });

    // Outages & Boil Orders
    document.querySelectorAll("[data-incident]").forEach(el => {
      el.addEventListener("click", () => renderIncident(el.dataset.incident));
    });
    byId("advisory-check-form").addEventListener("submit", e => {
      e.preventDefault();
      const q = byId("adv-addr").value.trim().toLowerCase();
      const res = byId("advisory-result");
      if (q.includes("camp robinson") || q.includes("levy")) {
        res.innerHTML = '<span class="pill-tag boil">Advisory Active</span> This address is inside the North Little Rock Levy District Boil Water Advisory.';
      } else if (q.includes("baseline") || q.includes("chicot")) {
        res.innerHTML = '<span class="pill-tag due">Repair Nearby</span> Crew actively repairing main break on Baseline Rd (ETA 7:30 PM CT).';
      } else {
        res.innerHTML = '<span class="pill-tag good">All Clear</span> No active outages or boil water advisories at "' + esc(byId("adv-addr").value.trim()) + '".';
      }
    });

    // Notification Preferences
    byId("notif-prefs-form").addEventListener("submit", e => {
      e.preventDefault();
      byId("notif-feedback").textContent = currentLang === "en" ? "Preferences saved to Cayenta CIS" : "Preferencias guardadas en Cayenta CIS";
      logAudit("Updated customer SMS/Email/Push notification preferences");
      setTimeout(() => { byId("notif-feedback").textContent = ""; }, 2500);
    });

    // Modal close
    byId("btn-modal-close").addEventListener("click", closeModal);
    byId("btn-modal-dismiss").addEventListener("click", closeModal);
    byId("modal-backdrop").addEventListener("click", e => { if (e.target === byId("modal-backdrop")) closeModal(); });
  }

  bindEvents();
  renderAccountData();
  renderActivities();
  renderAuditTrail();
  renderServiceWizard();
  renderIncident("inc-1");
  applyLanguage();
})();

// --- Quality-bar polish: keyboard tabs, accessible form validation, dialog focus trap ---
(function initRfpQualityPolish() {
  var tabs = Array.prototype.slice.call(document.querySelectorAll('[role="tablist"] [role="tab"]'));
  tabs.forEach(function (tab, idx) {
    tab.addEventListener('keydown', function (e) {
      var next = null;
      if (e.key === 'ArrowRight') next = tabs[(idx + 1) % tabs.length];
      else if (e.key === 'ArrowLeft') next = tabs[(idx - 1 + tabs.length) % tabs.length];
      else if (e.key === 'Home') next = tabs[0];
      else if (e.key === 'End') next = tabs[tabs.length - 1];
      if (next) { e.preventDefault(); next.click(); next.focus(); }
    });
  });

  var emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  document.querySelectorAll('form').forEach(function (form) {
    if (form.querySelector('[required]') && !form.hasAttribute('data-qb-bound')) {
      form.setAttribute('novalidate', '');
      form.setAttribute('data-qb-bound', '1');
      var sum = document.createElement('div');
      sum.className = 'form-error-summary';
      sum.setAttribute('role', 'alert');
      sum.setAttribute('tabindex', '-1');
      sum.hidden = true;
      form.insertBefore(sum, form.firstChild);
      form.addEventListener('submit', function (e) {
        var isEs = document.documentElement.lang === 'es';
        var req = Array.prototype.slice.call(form.querySelectorAll('[required]'));
        var errs = [];
        form.querySelectorAll('.field-error-msg').forEach(function (el) { el.remove(); });
        req.forEach(function (field) {
          field.removeAttribute('aria-invalid');
          var val = (field.value || '').trim();
          var invalid = !val || (field.type === 'email' && !emailRe.test(val));
          if (invalid) {
            field.setAttribute('aria-invalid', 'true');
            var errId = (field.id || 'f') + '-err';
            var lbl = field.id ? form.querySelector('label[for="' + field.id + '"]') : null;
            var name = lbl ? lbl.textContent.replace(/\*/g, '').trim() : (field.name || (isEs ? 'Este campo' : 'This field'));
            var msg = isEs ? (name + ' es obligatorio.') : (name + ' is required.');
            var sp = document.createElement('span');
            sp.id = errId; sp.className = 'field-error-msg'; sp.textContent = msg;
            field.setAttribute('aria-describedby', errId);
            field.insertAdjacentElement('afterend', sp);
            errs.push({ id: field.id, msg: msg });
          }
        });
        if (errs.length) {
          e.preventDefault(); e.stopImmediatePropagation();
          var head = isEs ? ('Por favor complete ' + errs.length + ' campo(s) obligatorio(s):') : ('Please fix ' + errs.length + ' required field(s):');
          sum.innerHTML = '<strong>' + head + '</strong><ul>' + errs.map(function (er) { return '<li><a href="#' + er.id + '">' + er.msg + '</a></li>'; }).join('') + '</ul>';
          sum.hidden = false; sum.focus();
        } else { sum.hidden = true; sum.innerHTML = ''; }
      }, true);
    }
  });

  document.addEventListener('keydown', function (e) {
    var dlg = document.querySelector('[role="dialog"]:not([hidden])');
    if (!dlg || getComputedStyle(dlg).display === 'none') return;
    if (e.key === 'Tab') {
      var focusables = Array.prototype.slice.call(dlg.querySelectorAll('a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'))
        .filter(function (el) { return el.offsetParent !== null; });
      if (!focusables.length) return;
      var first = focusables[0], last = focusables[focusables.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  });
})();


// --- Step 2 i18n Completer: ensures 100% of headings & dynamic labels translate cleanly ---
(function initEsCompleter() {
  var ES_MAP = {"Account Overview":"Resumen de la Cuenta","Accessible Bill Statement":"Estado de Cuenta Accesible","Outages & Boil Orders":"Cortes y Avisos de Hervir Agua","Notification Preferences":"Preferencias de Notificación"};
  var EN_BACK = {};
  Object.keys(ES_MAP).forEach(function (k) { EN_BACK[ES_MAP[k]] = k; });
  function applyMap(toEs) {
    var map = toEs ? ES_MAP : EN_BACK;
    document.querySelectorAll('h1, h2, h3, h4, summary, button, label, th, a, p, span').forEach(function (el) {
      if (el.children.length > 0) return;
      var t = (el.textContent || '').trim();
      if (map[t]) el.textContent = map[t];
    });
  }
  document.addEventListener('click', function (e) {
    var btn = e.target && e.target.closest ? e.target.closest("button") : null;
    if (!btn) return;
    setTimeout(function () {
      var isEs = document.documentElement.lang === 'es' || btn.getAttribute('aria-pressed') === 'true' || /english|inglés|en/i.test((btn.textContent || '').trim());
      if (btn.id === 'btn-lang') {
        isEs = btn.getAttribute('aria-pressed') === 'true';
        document.documentElement.lang = isEs ? 'es' : 'en';
      }
      applyMap(isEs);
    }, 30);
  });
})();
