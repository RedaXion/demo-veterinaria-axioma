// =========================================================================
// Clínica Veterinaria Teniente Cruz — Multi-Page Web App + Hidden Admin
// Shared state in localStorage across all pages (index, servicios, equipo,
// portal, contacto, admin) + Vaccine 5/3/2/1-day Reminders + Visual Calendar.
// =========================================================================

const STORAGE_KEY = "vet_teniente_cruz_state_v3";
const ADMIN_AUTH_KEY = "vet_tc_admin_logged_in";

const DOCTORS = [
  { id: "patricia", name: "Dra. Patricia Vargas", role: "Directora Médica · Medicina Interna y Preventiva", colorClass: "" },
  { id: "sofia", name: "Dra. Sofía Herrera", role: "Medicina Felina Amigable y Dermatología", colorClass: "doc-sofia" },
  { id: "matias", name: "Dr. Matías Valenzuela", role: "Cirugía, Ecografía y Diagnóstico", colorClass: "doc-matias" }
];

const DAYS = ["Lunes", "Martes", "Miércoles", "Jueves", "Viernes", "Sábado"];
const HOURS = ["09:00", "10:00", "11:00", "12:00", "13:00", "14:00", "15:00", "16:00", "17:00", "18:00"];

const DEFAULT_STATE = {
  theme: "sage",
  tutor: {
    loggedIn: true,
    name: "Camila Soto",
    email: "camila.soto@ejemplo.cl"
  },
  selectedPetId: "pet-milo",
  services: [
    { id: "srv-1", icon: "🩺", name: "Consulta Médica General", desc: "Examen físico completo, diagnóstico clínico y orientación preventiva.", price: "$22.000" },
    { id: "srv-2", icon: "💉", name: "Vacunación y Microchipeo", desc: "Vacunas anuales para perros y gatos + Carnet Digital con avisos automáticos.", price: "$18.000" },
    { id: "srv-3", icon: "🩻", name: "Ecografía y Laboratorio", desc: "Hemogramas, perfiles bioquímicos y ecografía abdominal en clínica.", price: "$38.000" },
    { id: "srv-4", icon: "✂️", name: "Peluquería y Baño Medicado", desc: "Baño higiénico o dermatológico con productos hipoalergénicos.", price: "$25.000" }
  ],
  patients: [
    {
      id: "pet-milo",
      name: "Milo",
      species: "Felino",
      avatar: "🐈",
      breed: "Gata Europea",
      weight: "4,4 kg",
      age: "2 años",
      chip: "#956000018842011",
      tutor: "Camila Soto",
      vaccines: [
        { name: "Vacuna Triple Felina", date: "Próxima: en 2 días", daysLeft: 2, status: "Faltan 2 días" },
        { name: "Leucemia Felina", date: "Aplicada: 02 May 2026", daysLeft: 130, status: "Vigente" }
      ]
    },
    {
      id: "pet-luna",
      name: "Luna",
      species: "Canino",
      avatar: "🐕",
      breed: "Golden Retriever",
      weight: "26,4 kg",
      age: "3 años",
      chip: "#956000014289104",
      tutor: "Camila Soto",
      vaccines: [
        { name: "Antiparasitario Externo", date: "Próxima: en 5 días", daysLeft: 5, status: "Faltan 5 días" },
        { name: "Óctuple Canina", date: "Aplicada: 14 Mar 2026", daysLeft: 80, status: "Vigente" },
        { name: "Antirrábica", date: "Aplicada: 14 Mar 2026", daysLeft: 80, status: "Vigente" }
      ]
    },
    {
      id: "pet-toby",
      name: "Toby",
      species: "Canino",
      avatar: "🐩",
      breed: "Poodle Toy",
      weight: "5,2 kg",
      age: "5 años",
      chip: "#956000011203944",
      tutor: "Andrea Muñoz",
      vaccines: [
        { name: "Óctuple Canina", date: "Próxima: mañana", daysLeft: 1, status: "Falta 1 día" }
      ]
    },
    {
      id: "pet-nala",
      name: "Nala",
      species: "Canino",
      avatar: "🐶",
      breed: "Mestiza",
      weight: "14,0 kg",
      age: "4 años",
      chip: "#956000017751209",
      tutor: "Felipe Araya",
      vaccines: [
        { name: "Antirrábica", date: "Próxima: en 3 días", daysLeft: 3, status: "Faltan 3 días" }
      ]
    }
  ],
  appointments: [
    { id: "apt-1", day: "Miércoles", time: "10:00", pet: "Luna", tutor: "Camila Soto", service: "Control Preventivo", doctor: "Dra. Patricia Vargas", status: "Confirmada" },
    { id: "apt-2", day: "Miércoles", time: "11:00", pet: "Milo", tutor: "Camila Soto", service: "Vacuna Triple Felina", doctor: "Dra. Sofía Herrera", status: "Confirmada" },
    { id: "apt-3", day: "Miércoles", time: "15:00", pet: "Nala", tutor: "Felipe Araya", service: "Ecografía Abdominal", doctor: "Dr. Matías Valenzuela", status: "En consulta" },
    { id: "apt-4", day: "Jueves", time: "10:00", pet: "Toby", tutor: "Andrea Muñoz", service: "Vacuna Óctuple", doctor: "Dra. Patricia Vargas", status: "Confirmada" },
    { id: "apt-5", day: "Viernes", time: "12:00", pet: "Milo", tutor: "Camila Soto", service: "Control Dermatológico", doctor: "Dra. Sofía Herrera", status: "Confirmada" },
    { id: "apt-6", day: "Lunes", time: "16:00", pet: "Rocco", tutor: "Catalina Rojas", service: "Consulta General", doctor: "Dr. Matías Valenzuela", status: "Atendida" }
  ],
  messages: [
    {
      id: "msg-1",
      name: "Catalina Rojas",
      pet: "Rocco (perro)",
      email: "catalina.rojas@ejemplo.cl",
      service: "Vacunación y Microchipeo",
      text: "Hola Dra. Patricia, quisiera consultar disponibilidad para vacuna óctuple esta semana en Pudahuel.",
      date: "Hoy 10:15",
      read: false
    }
  ]
};

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) return JSON.parse(raw);
  } catch (e) {}
  return JSON.parse(JSON.stringify(DEFAULT_STATE));
}

let state = loadState();
function saveState() {
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); } catch (e) {}
}

// Toast
let toastTimer = null;
function showToast(msg) {
  let el = document.getElementById("demoToast");
  if (!el) {
    el = document.createElement("div");
    el.id = "demoToast";
    el.className = "demo-toast";
    document.body.appendChild(el);
  }
  el.textContent = msg;
  el.classList.add("visible");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove("visible"), 3600);
}

// Theme Switcher
const THEME_COLORS = { sage: "#122b26", ocean: "#17375e", terracotta: "#8c4428", plum: "#4b2d59" };
function applyTheme(theme) {
  state.theme = theme;
  if (theme === "sage") document.body.removeAttribute("data-theme");
  else document.body.setAttribute("data-theme", theme);
  const meta = document.getElementById("metaThemeColor");
  if (meta) meta.setAttribute("content", THEME_COLORS[theme] || "#122b26");
  document.querySelectorAll(".swatch").forEach((sw) => sw.classList.toggle("active", sw.dataset.theme === theme));
  saveState();
}

function getUpcomingVaccineAlerts() {
  const alerts = [];
  state.patients.forEach((p) => {
    p.vaccines.forEach((v) => {
      if (typeof v.daysLeft === "number" && v.daysLeft <= 5 && v.daysLeft >= 0) {
        alerts.push({ pet: p.name, species: p.species, tutor: p.tutor, vaccine: v.name, daysLeft: v.daysLeft });
      }
    });
  });
  alerts.sort((a, b) => a.daysLeft - b.daysLeft);
  return alerts;
}

// =========================================================================
// Shared Public UI (Navbar, Mobile Menu, WhatsApp Circle, Theme Switcher, Booking Modal)
// =========================================================================
function initSharedPublicUI() {
  // Mobile menu
  const menuToggle = document.getElementById("menuToggle");
  const navLinks = document.getElementById("navLinks");
  menuToggle?.addEventListener("click", () => navLinks?.classList.toggle("open"));

  // Notification Bell Badge
  const alerts = getUpcomingVaccineAlerts();
  const badge = document.getElementById("headerNotifBadge");
  if (badge) {
    badge.textContent = alerts.length;
    badge.style.display = alerts.length ? "grid" : "none";
  }

  // WhatsApp Floating Circle Button (Demo)
  document.querySelectorAll(".wa-float").forEach((btn) => {
    btn.addEventListener("click", () => {
      showToast("💬 WhatsApp Clínica Veterinaria Teniente Cruz (en versión final abre chat directo)");
    });
  });

  // Theme Switcher
  const tBtn = document.getElementById("themeToggleBtn");
  const tPanel = document.getElementById("themePalettePanel");
  tBtn?.addEventListener("click", () => tPanel?.classList.toggle("open"));
  document.querySelectorAll(".swatch").forEach((sw) => {
    sw.addEventListener("click", () => {
      applyTheme(sw.dataset.theme);
      showToast(`Color de marca cambiado a ${sw.title}`);
    });
  });

  // Booking Modal (shared across public pages)
  const bookingModal = document.getElementById("bookingModal");
  document.querySelectorAll(".open-booking-btn").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      e.preventDefault();
      if (btn.dataset.doctor && document.getElementById("bkVet")) {
        document.getElementById("bkVet").value = btn.dataset.doctor;
      }
      if (btn.dataset.service && document.getElementById("bkService")) {
        document.getElementById("bkService").value = btn.dataset.service;
      }
      bookingModal?.classList.add("open");
    });
  });

  document.querySelectorAll("[data-close-modal]").forEach((btn) => {
    btn.addEventListener("click", () => document.getElementById(btn.dataset.closeModal)?.classList.remove("open"));
  });
  document.querySelectorAll(".modal-backdrop").forEach((bg) => {
    bg.addEventListener("click", (e) => { if (e.target === bg) bg.classList.remove("open"); });
  });

  document.getElementById("bookingForm")?.addEventListener("submit", (e) => {
    e.preventDefault();
    const day = document.getElementById("bkDay").value;
    const time = document.getElementById("bkTime").value;
    const doctor = document.getElementById("bkVet").value;
    const conflict = state.appointments.find((a) => a.day === day && a.time === time && a.doctor === doctor && a.status !== "Cancelada");
    if (conflict) {
      showToast(`⚠️ ${doctor} ya tiene hora el ${day} a las ${time}. Elige otro horario.`);
      return;
    }
    const newApt = {
      id: "apt-" + Date.now(),
      day,
      time,
      pet: document.getElementById("bkPet").value.trim(),
      tutor: document.getElementById("bkTutor").value.trim(),
      service: document.getElementById("bkService").value,
      doctor,
      status: "Confirmada"
    };
    state.appointments.unshift(newApt);
    saveState();
    bookingModal?.classList.remove("open");
    e.target.reset();
    showToast(`✅ Hora agendada con ${doctor} (${day} ${time} hrs)`);
    if (typeof window.onStateUpdated === "function") window.onStateUpdated();
  });

  // PWA Service Worker
  if ("serviceWorker" in navigator) {
    navigator.serviceWorker.register("./sw.js").catch(() => {});
  }
}

// =========================================================================
// Page-Specific Initializers
// =========================================================================
function renderServicesPage() {
  const grid = document.getElementById("publicServicesGrid");
  if (!grid) return;
  grid.innerHTML = state.services
    .map(
      (s) => `
      <article class="mini-card">
        <div class="mini-icon">${s.icon}</div>
        <h4>${s.name}</h4>
        <p>${s.desc}</p>
        <span class="mini-meta">Valor referencial: ${s.price}</span>
      </article>`
    )
    .join("");
}

function renderPortalPage() {
  const loggedOut = document.getElementById("portalLoggedOutView");
  const loggedIn = document.getElementById("portalLoggedInView");
  if (!loggedOut || !loggedIn) return;

  if (state.tutor.loggedIn) {
    loggedOut.style.display = "none";
    loggedIn.style.display = "block";
    document.getElementById("tutorNameDisplay").textContent = state.tutor.name;
    document.getElementById("tutorEmailDisplay").textContent = state.tutor.email;
    document.getElementById("tutorInitials").textContent = state.tutor.name.split(" ").map((w) => w[0]).join("").slice(0, 2).toUpperCase();
  } else {
    loggedOut.style.display = "block";
    loggedIn.style.display = "none";
  }

  // Notifications box (5, 3, 2, 1 days before vaccine)
  const notifContainer = document.getElementById("portalNotifList");
  const alerts = getUpcomingVaccineAlerts();
  if (notifContainer) {
    notifContainer.innerHTML = alerts.length
      ? alerts
          .map(
            (a) => `
            <div class="notif-alert-item">
              <div>
                <strong>🔔 ${a.daysLeft === 1 ? "Mañana" : `Faltan ${a.daysLeft} días`}: ${a.vaccine} (${a.pet})</strong>
                <div class="small-text muted">Recordatorio automático programado (avisos 5, 3, 2 y 1 día antes)</div>
              </div>
              <button type="button" class="btn btn-primary btn-sm open-booking-btn" data-service="Vacunación y Microchipeo">Agendar vacuna</button>
            </div>`
          )
          .join("")
      : `<p class="muted small-text">Todas las vacunas están al día.</p>`;
    notifContainer.querySelectorAll(".open-booking-btn").forEach((b) =>
      b.addEventListener("click", () => document.getElementById("bookingModal")?.classList.add("open"))
    );
  }

  // Pet selector
  const petList = document.getElementById("portalPetList");
  const tutorPets = state.patients.filter((p) => p.tutor.toLowerCase() === state.tutor.name.toLowerCase());
  const visiblePets = tutorPets.length ? tutorPets : state.patients.slice(0, 2);
  if (!visiblePets.some((p) => p.id === state.selectedPetId)) state.selectedPetId = visiblePets[0]?.id;

  petList.innerHTML = visiblePets
    .map((p) => `<button type="button" class="pet-pill ${p.id === state.selectedPetId ? "active" : ""}" data-pet-id="${p.id}">${p.avatar} ${p.name}</button>`)
    .join("");
  petList.querySelectorAll(".pet-pill").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.selectedPetId = btn.dataset.petId;
      saveState();
      renderPortalPage();
    });
  });

  const pet = state.patients.find((p) => p.id === state.selectedPetId) || state.patients[0];
  if (!pet) return;

  const urgent = pet.vaccines.find((v) => typeof v.daysLeft === "number" && v.daysLeft <= 5);
  document.getElementById("petAvatar").textContent = pet.avatar;
  document.getElementById("petNameDisplay").textContent = pet.name;
  const badge = document.getElementById("petStatusBadge");
  badge.textContent = urgent ? (urgent.daysLeft === 1 ? "Falta 1 día" : `Faltan ${urgent.daysLeft} días`) : "Todo al día";
  badge.className = urgent ? (urgent.daysLeft <= 2 ? "pill-urgent" : "pill-warn") : "pill-ok";
  document.getElementById("petMetaDisplay").textContent = `${pet.species === "Felino" ? "Tu gata" : "Tu perro"} · ${pet.breed}`;

  const msgEl = document.getElementById("simpleAlertMessage");
  if (msgEl) {
    if (urgent) {
      const when = urgent.daysLeft === 1 ? "mañana" : `en ${urgent.daysLeft} días`;
      const fecha = urgent.daysLeft === 2 ? "el Viernes 25 de Diciembre" : urgent.daysLeft === 5 ? "el Lunes 28 de Diciembre" : "esta semana";
      msgEl.textContent = `🔔 Hola ${state.tutor.name.split(" ")[0]}, te toca venir al veterinario ${fecha} para ${urgent.name} de ${pet.name} (${when}).`;
    } else {
      msgEl.textContent = `✅ ${pet.name} está al día. Te avisaremos automáticamente 5, 3, 2 y 1 día antes de su próxima visita.`;
    }
  }

  const nextAppt = state.appointments.find((a) => a.pet.toLowerCase() === pet.name.toLowerCase() && a.status !== "Atendida" && a.status !== "Cancelada");
  document.getElementById("petNextApptTitle").textContent = nextAppt ? nextAppt.service : "Sin hora reservada todavía";
  document.getElementById("petNextApptDate").textContent = nextAppt ? `${nextAppt.day} · ${nextAppt.time} hrs` : "Puedes agendar cuando te acomode";
  document.getElementById("petNextApptVet").textContent = nextAppt ? nextAppt.doctor : "Clínica Veterinaria Teniente Cruz";
}

function initPortalInteractions() {
  if (!document.getElementById("portalAuthForm")) return;

  let authMode = "login";
  document.querySelectorAll(".auth-tab").forEach((tab) => {
    tab.addEventListener("click", () => {
      authMode = tab.dataset.authTab;
      document.querySelectorAll(".auth-tab").forEach((t) => t.classList.toggle("active", t === tab));
      document.getElementById("authNameWrap").style.display = authMode === "register" ? "block" : "none";
      document.getElementById("authSubmitBtn").textContent = authMode === "register" ? "Crear cuenta e ingresar" : "Entrar al portal";
    });
  });

  document.getElementById("portalAuthForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const email = document.getElementById("authEmailInput").value.trim() || "camila.soto@ejemplo.cl";
    const name = authMode === "register" ? (document.getElementById("authNameInput").value.trim() || "Nuevo Tutor") : (email.includes("camila") ? "Camila Soto" : email.split("@")[0]);
    state.tutor = { loggedIn: true, name, email };
    saveState();
    renderPortalPage();
    showToast(`Bienvenido/a, ${name}`);
  });

  document.getElementById("portalLogoutBtn")?.addEventListener("click", () => {
    state.tutor.loggedIn = false;
    saveState();
    renderPortalPage();
    showToast("Sesión cerrada");
  });

  // Simulate 5 / 3 / 2 / 1-day notification buttons
  document.querySelectorAll("[data-sim-days]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const d = Number(btn.dataset.simDays);
      const label = d === 1 ? "Mañana (falta 1 día)" : `En ${d} días`;
      const msg = `🔔 Notificación enviada: ${label} toca la vacuna Triple Felina de tu gata Milo en Clínica Veterinaria Teniente Cruz.`;
      showToast(msg);
      if ("Notification" in window && Notification.permission === "granted") {
        new Notification("Clínica Veterinaria Teniente Cruz", { body: msg });
      }
    });
  });

  document.getElementById("enablePushBtn")?.addEventListener("click", async () => {
    if (!("Notification" in window)) {
      showToast("Notificaciones activadas en modo vista previa");
      return;
    }
    const perm = await Notification.requestPermission();
    showToast(perm === "granted" ? "✅ Notificaciones del navegador activadas (avisos 5, 3, 2 y 1 día antes)" : "Avisos activos dentro del portal");
  });

  ["printCarnetBtn", "printCarnetTopBtn"].forEach((id) => {
    document.getElementById(id)?.addEventListener("click", () => {
      showToast("Preparando Carnet Digital de Vacunas para imprimir / PDF...");
      setTimeout(() => window.print(), 250);
    });
  });

  document.getElementById("openAddPetModalBtn")?.addEventListener("click", () => {
    document.getElementById("patientModal")?.classList.add("open");
  });
  document.getElementById("patientForm")?.addEventListener("submit", (e) => {
    e.preventDefault();
    const species = document.getElementById("ptSpecies").value;
    const pet = {
      id: "pet-" + Date.now(),
      name: document.getElementById("ptName").value.trim(),
      species,
      avatar: species === "Felino" ? "🐈" : "🐕",
      breed: document.getElementById("ptBreed").value.trim(),
      weight: document.getElementById("ptWeight").value.trim(),
      age: "Recién registrada",
      chip: "#9560000" + Math.floor(10000000 + Math.random() * 89999999),
      tutor: state.tutor.name,
      vaccines: [{ name: "Control inicial", date: "Próximo: en 3 días", daysLeft: 3, status: "Faltan 3 días" }]
    };
    state.patients.unshift(pet);
    state.selectedPetId = pet.id;
    saveState();
    document.getElementById("patientModal")?.classList.remove("open");
    e.target.reset();
    renderPortalPage();
    showToast(`🐾 ${pet.name} agregada con recordatorios automáticos activos`);
  });

  window.onStateUpdated = renderPortalPage;
  renderPortalPage();
}

function initContactPage() {
  const form = document.getElementById("publicContactForm");
  if (!form) return;
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    state.messages.unshift({
      id: "msg-" + Date.now(),
      name: document.getElementById("contactName").value.trim(),
      pet: document.getElementById("contactPet").value.trim(),
      email: document.getElementById("contactEmail").value.trim(),
      service: document.getElementById("contactService").value,
      text: document.getElementById("contactMessage").value.trim(),
      date: "Recién enviado",
      read: false
    });
    saveState();
    form.reset();
    showToast("✉️ Consulta enviada — ya está visible en el Panel Administrativo");
  });
}

// =========================================================================
// ADMIN PAGE (Protected by Admin / Admin123 + Visual Medical Calendar)
// =========================================================================
function initAdminPage() {
  const loginScreen = document.getElementById("adminLoginScreen");
  const adminShell = document.getElementById("adminShell");
  if (!loginScreen || !adminShell) return;

  function showAdminView(isAuth) {
    loginScreen.style.display = isAuth ? "none" : "grid";
    adminShell.style.display = isAuth ? "flex" : "none";
    if (isAuth) renderAdminAll();
  }

  document.getElementById("adminLoginForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const u = document.getElementById("adminUser").value.trim();
    const p = document.getElementById("adminPass").value.trim();
    const valid = (u === "Admin" && p === "Admin123") || (u === "ADMIN" && p === "ADMIN123");
    const err = document.getElementById("adminLoginError");
    if (valid) {
      sessionStorage.setItem(ADMIN_AUTH_KEY, "1");
      err.style.display = "none";
      showAdminView(true);
    } else {
      err.style.display = "block";
    }
  });

  document.getElementById("adminLogoutBtn").addEventListener("click", () => {
    sessionStorage.removeItem(ADMIN_AUTH_KEY);
    showAdminView(false);
  });

  document.getElementById("adminResetBtn").addEventListener("click", () => {
    localStorage.removeItem(STORAGE_KEY);
    state = JSON.parse(JSON.stringify(DEFAULT_STATE));
    saveState();
    renderAdminAll();
    showToast("↻ Datos de demostración restaurados");
  });

  // Admin Sidebar Navigation
  document.querySelectorAll(".admin-nav-item").forEach((btn) => {
    btn.addEventListener("click", () => {
      const tab = btn.dataset.adminTab;
      document.querySelectorAll(".admin-nav-item").forEach((b) => b.classList.toggle("active", b === btn));
      document.querySelectorAll(".admin-tab-panel").forEach((p) => p.classList.toggle("active", p.id === `adminTab-${tab}`));
    });
  });

  // Calendar State
  let calMode = "day"; // "day" (multi-doctor columns) or "week" (Google Calendar week for 1 doctor)
  let calDay = "Miércoles";
  let calDoctor = DOCTORS[0].name;

  function renderAvailabilityFinder() {
    const day = document.getElementById("availDaySelect").value;
    const time = document.getElementById("availTimeSelect").value;
    const box = document.getElementById("availResults");
    box.innerHTML = DOCTORS.map((d) => {
      if (time === "13:00") {
        return `<div class="avail-doc-card busy"><div><strong>${d.name}</strong><div class="small-text muted">Horario de colación</div></div><span class="pill-warn">Colación</span></div>`;
      }
      const busy = state.appointments.find((a) => a.day === day && a.time === time && a.doctor === d.name && a.status !== "Cancelada");
      if (busy) {
        return `<div class="avail-doc-card busy"><div><strong>${d.name}</strong><div class="small-text muted">Ocupado: ${busy.pet} (${busy.service})</div></div><span class="pill-cancel">Ocupado</span></div>`;
      }
      return `<div class="avail-doc-card free"><div><strong>${d.name}</strong><div class="small-text muted">Disponible ${day} ${time}</div></div><button type="button" class="btn btn-primary btn-sm" data-quick-book="${d.name}|${day}|${time}">Agendar</button></div>`;
    }).join("");

    box.querySelectorAll("[data-quick-book]").forEach((b) => {
      b.addEventListener("click", () => {
        const [doc, dy, tm] = b.dataset.quickBook.split("|");
        openAdminBookingModal(doc, dy, tm);
      });
    });
  }

  function docColorClass(docName) {
    return DOCTORS.find((d) => d.name === docName)?.colorClass || "";
  }

  function renderCalendarGrid() {
    const table = document.getElementById("calTable");
    const dayPickerWrap = document.getElementById("calDayPickerWrap");
    const docPickerWrap = document.getElementById("calDocPickerWrap");
    dayPickerWrap.style.display = calMode === "day" ? "flex" : "none";
    docPickerWrap.style.display = calMode === "week" ? "flex" : "none";

    if (calMode === "day") {
      // Columns = Doctors, Rows = Hours (like AgendaPro / Reservo)
      let html = `<thead><tr><th>Hora</th>${DOCTORS.map((d) => `<th>${d.name}</th>`).join("")}</tr></thead><tbody>`;
      HOURS.forEach((h) => {
        html += `<tr><td class="cal-time-cell">${h}</td>`;
        DOCTORS.forEach((d) => {
          if (h === "13:00") {
            html += `<td class="cal-slot-lunch">Colación</td>`;
            return;
          }
          const apt = state.appointments.find((a) => a.day === calDay && a.time === h && a.doctor === d.name && a.status !== "Cancelada");
          if (apt) {
            html += `<td><button type="button" class="cal-event ${docColorClass(d.name)}" data-edit-apt="${apt.id}"><strong>${apt.pet} · ${apt.tutor}</strong><span>${apt.service} · ${apt.status}</span></button></td>`;
          } else {
            html += `<td><button type="button" class="cal-slot-empty" data-new-slot="${d.name}|${calDay}|${h}">+ Agendar</button></td>`;
          }
        });
        html += `</tr>`;
      });
      html += `</tbody>`;
      table.innerHTML = html;
    } else {
      // Columns = Lunes..Sábado for 1 selected Doctor (Google Calendar Week View)
      let html = `<thead><tr><th>Hora</th>${DAYS.map((dy) => `<th>${dy}</th>`).join("")}</tr></thead><tbody>`;
      HOURS.forEach((h) => {
        html += `<tr><td class="cal-time-cell">${h}</td>`;
        DAYS.forEach((dy) => {
          if (h === "13:00") {
            html += `<td class="cal-slot-lunch">Colación</td>`;
            return;
          }
          const apt = state.appointments.find((a) => a.day === dy && a.time === h && a.doctor === calDoctor && a.status !== "Cancelada");
          if (apt) {
            html += `<td><button type="button" class="cal-event ${docColorClass(calDoctor)}" data-edit-apt="${apt.id}"><strong>${apt.pet} · ${apt.tutor}</strong><span>${apt.service} · ${apt.status}</span></button></td>`;
          } else {
            html += `<td><button type="button" class="cal-slot-empty" data-new-slot="${calDoctor}|${dy}|${h}">+ Agendar</button></td>`;
          }
        });
        html += `</tr>`;
      });
      html += `</tbody>`;
      table.innerHTML = html;
    }

    table.querySelectorAll("[data-new-slot]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const [doc, dy, tm] = btn.dataset.newSlot.split("|");
        openAdminBookingModal(doc, dy, tm);
      });
    });

    table.querySelectorAll("[data-edit-apt]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const apt = state.appointments.find((a) => a.id === btn.dataset.editApt);
        if (!apt) return;
        const statuses = ["Confirmada", "En consulta", "Atendida", "Cancelada"];
        apt.status = statuses[(statuses.indexOf(apt.status) + 1) % statuses.length];
        saveState();
        renderAdminAll();
        showToast(`Cita de ${apt.pet} (${apt.doctor}) → ${apt.status}`);
      });
    });
  }

  function openAdminBookingModal(doctor, day, time) {
    document.getElementById("bkVet").value = doctor || DOCTORS[0].name;
    document.getElementById("bkDay").value = day || "Miércoles";
    document.getElementById("bkTime").value = time || "10:00";
    document.getElementById("bookingModal").classList.add("open");
  }

  document.querySelectorAll("[data-cal-mode]").forEach((btn) => {
    btn.addEventListener("click", () => {
      calMode = btn.dataset.calMode;
      document.querySelectorAll("[data-cal-mode]").forEach((b) => b.classList.toggle("active", b === btn));
      renderCalendarGrid();
    });
  });

  document.getElementById("calDaySelect").addEventListener("change", (e) => {
    calDay = e.target.value;
    renderCalendarGrid();
  });

  document.querySelectorAll("[data-doc-filter]").forEach((btn) => {
    btn.addEventListener("click", () => {
      calDoctor = btn.dataset.docFilter;
      document.querySelectorAll("[data-doc-filter]").forEach((b) => b.classList.toggle("active", b === btn));
      renderCalendarGrid();
    });
  });

  document.getElementById("availDaySelect").addEventListener("change", renderAvailabilityFinder);
  document.getElementById("availTimeSelect").addEventListener("change", renderAvailabilityFinder);

  function renderAdminAll() {
    const activeAppts = state.appointments.filter((a) => a.status !== "Cancelada").length;
    const alerts = getUpcomingVaccineAlerts();
    const unread = state.messages.filter((m) => !m.read).length;

    document.getElementById("kpiAppts").textContent = activeAppts;
    document.getElementById("kpiPatients").textContent = state.patients.length;
    document.getElementById("kpiAlerts").textContent = alerts.length;
    document.getElementById("kpiMsgs").textContent = state.messages.length;
    document.getElementById("navPetCount").textContent = state.patients.length;
    document.getElementById("navMsgCount").textContent = unread || state.messages.length;

    renderAvailabilityFinder();
    renderCalendarGrid();

    // Patients & Vaccine Alerts
    const q = (document.getElementById("patientSearchInput")?.value || "").toLowerCase();
    const pts = state.patients.filter((p) => p.name.toLowerCase().includes(q) || p.tutor.toLowerCase().includes(q));
    const pGrid = document.getElementById("adminPatientsGrid");
    pGrid.innerHTML = pts
      .map(
        (p) => `
        <div class="patient-admin-card">
          <div class="patient-admin-head">
            <div>
              <h5>${p.avatar} ${p.name} <small class="muted">(${p.species})</small></h5>
              <span class="small-text muted">${p.breed} · ${p.weight} · Tutor: <strong>${p.tutor}</strong></span>
            </div>
          </div>
          <div class="patient-vac-tags">
            ${p.vaccines.map((v) => `<span class="${v.daysLeft <= 2 ? "pill-urgent" : v.daysLeft <= 5 ? "pill-warn" : "pill-ok"}">${v.name} (${v.status})</span>`).join("")}
          </div>
          <button type="button" class="btn btn-outline btn-sm" data-mark-vac="${p.id}">+ Aplicar vacuna hoy</button>
        </div>`
      )
      .join("");
    pGrid.querySelectorAll("[data-mark-vac]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const pet = state.patients.find((p) => p.id === btn.dataset.markVac);
        if (!pet) return;
        pet.vaccines.unshift({ name: pet.species === "Felino" ? "Refuerzo Triple Felina" : "Refuerzo Óctuple", date: "Aplicada hoy", daysLeft: 365, status: "Vigente" });
        saveState();
        renderAdminAll();
        showToast(`✅ Vacuna registrada para ${pet.name} (sincronizada con el Portal de Clientes)`);
      });
    });

    // Services Editor
    const sEd = document.getElementById("adminServicesEditor");
    sEd.innerHTML = state.services
      .map(
        (s) => `
        <div class="service-edit-row">
          <input type="text" value="${s.name}" data-srv-name="${s.id}" />
          <input type="text" value="${s.price}" data-srv-price="${s.id}" />
          <button type="button" class="btn btn-primary btn-sm" data-save-srv="${s.id}">Guardar</button>
        </div>`
      )
      .join("");
    sEd.querySelectorAll("[data-save-srv]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const id = btn.dataset.saveSrv;
        const srv = state.services.find((s) => s.id === id);
        srv.name = document.querySelector(`[data-srv-name="${id}"]`).value.trim() || srv.name;
        srv.price = document.querySelector(`[data-srv-price="${id}"]`).value.trim() || srv.price;
        saveState();
        showToast(`✅ "${srv.name}" actualizado (${srv.price}) en Servicios`);
      });
    });

    // Web Messages
    const mList = document.getElementById("adminMessagesList");
    mList.innerHTML = state.messages
      .map(
        (m) => `
        <div class="msg-card ${m.read ? "" : "unread"}">
          <div class="msg-head"><strong>${m.name} · <span class="muted">${m.pet}</span></strong><span class="small-text muted">${m.date}</span></div>
          <p class="small-text muted" style="margin:0 0 0.35rem;">${m.service} · ${m.email}</p>
          <p style="margin:0 0 0.55rem; font-size:0.9rem;">${m.text}</p>
          ${m.read ? '<span class="pill-ok">Leída</span>' : `<button type="button" class="link-btn" data-read-msg="${m.id}">Marcar leída ✓</button>`}
        </div>`
      )
      .join("");
    mList.querySelectorAll("[data-read-msg]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const msg = state.messages.find((m) => m.id === btn.dataset.readMsg);
        if (msg) msg.read = true;
        saveState();
        renderAdminAll();
      });
    });
  }

  document.getElementById("patientSearchInput")?.addEventListener("input", renderAdminAll);
  window.onStateUpdated = renderAdminAll;

  showAdminView(sessionStorage.getItem(ADMIN_AUTH_KEY) === "1");
}

// Boot
applyTheme(state.theme || "sage");
initSharedPublicUI();
renderServicesPage();
initPortalInteractions();
initContactPage();
initAdminPage();
