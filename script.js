// =========================================================================
// Clínica Veterinaria Valle Verde — Interactive Demo Web App (Plan Intermedio)
// Persists state in localStorage so appointments, patients, vaccines, prices,
// and contact messages all work live on GitHub Pages with zero backend.
// =========================================================================

const STORAGE_KEY = "valle_verde_demo_state_v2";

const DEFAULT_STATE = {
  theme: "sage",
  tutor: {
    loggedIn: true,
    name: "Camila Soto",
    email: "camila.soto@ejemplo.cl"
  },
  selectedPetId: "pet-1",
  services: [
    { id: "srv-1", icon: "💉", name: "Consulta y Vacunación", desc: "Examen físico completo, vacunas anuales y carnet digital actualizado.", price: "$22.000" },
    { id: "srv-2", icon: "🩻", name: "Ecografía y Exámenes", desc: "Hemogramas, perfiles bioquímicos y ecografía abdominal en clínica.", price: "$38.000" },
    { id: "srv-3", icon: "🦷", name: "Odontología Veterinaria", desc: "Destartraje ultrasónico y prevención periodontal con anestesia segura.", price: "$65.000" },
    { id: "srv-4", icon: "✂️", name: "Peluquería y Baño Medicado", desc: "Baño higiénico o dermatológico con productos hipoalergénicos.", price: "$25.000" }
  ],
  patients: [
    {
      id: "pet-1",
      name: "Luna",
      species: "Canino",
      avatar: "🐕",
      breed: "Golden Retriever",
      weight: "26,4 kg",
      age: "3 años",
      chip: "#956000014289104",
      tutor: "Camila Soto",
      vaccines: [
        { name: "Óctuple Canina", date: "14 Mar 2026", status: "Vigente", due: false },
        { name: "Antirrábica", date: "14 Mar 2026", status: "Vigente", due: false },
        { name: "Antiparasitario Externo", date: "10 Oct 2026", status: "Renovar pronto", due: true }
      ]
    },
    {
      id: "pet-2",
      name: "Milo",
      species: "Felino",
      avatar: "🐈",
      breed: "Siamés",
      weight: "4,8 kg",
      age: "2 años",
      chip: "#956000018842011",
      tutor: "Camila Soto",
      vaccines: [
        { name: "Triple Felina", date: "02 May 2026", status: "Vigente", due: false },
        { name: "Leucemia Felina", date: "02 May 2026", status: "Vigente", due: false }
      ]
    },
    {
      id: "pet-3",
      name: "Toby",
      species: "Canino",
      avatar: "🐩",
      breed: "Poodle Toy",
      weight: "5,2 kg",
      age: "5 años",
      chip: "#956000011203944",
      tutor: "Andrea Muñoz",
      vaccines: [
        { name: "Óctuple Canina", date: "20 Nov 2025", status: "Renovar pronto", due: true }
      ]
    },
    {
      id: "pet-4",
      name: "Nala",
      species: "Canino",
      avatar: "🐶",
      breed: "Mestiza",
      weight: "14,0 kg",
      age: "4 años",
      chip: "#956000017751209",
      tutor: "Felipe Araya",
      vaccines: [
        { name: "Antirrábica", date: "11 Ago 2026", status: "Vigente", due: false }
      ]
    }
  ],
  appointments: [
    { id: "apt-1", date: "2026-12-23", time: "10:00", pet: "Milo", tutor: "Camila Soto", service: "Vacuna Triple Felina", vet: "Dra. Sofía Herrera", status: "Atendida" },
    { id: "apt-2", date: "2026-12-23", time: "11:30", pet: "Luna", tutor: "Camila Soto", service: "Control Preventivo", vet: "Dra. Camila Morales", status: "En consulta" },
    { id: "apt-3", date: "2026-12-23", time: "12:45", pet: "Toby", tutor: "Andrea Muñoz", service: "Peluquería y Baño", vet: "Equipo Peluquería", status: "Confirmada" },
    { id: "apt-4", date: "2026-12-23", time: "15:15", pet: "Nala", tutor: "Felipe Araya", service: "Ecografía y Exámenes", vet: "Dr. Matías Valenzuela", status: "Confirmada" }
  ],
  messages: [
    {
      id: "msg-1",
      name: "Catalina Rojas",
      pet: "Rocco (perro)",
      email: "catalina.rojas@ejemplo.cl",
      service: "Consulta general / Vacunación",
      text: "Hola, quisiera consultar disponibilidad para vacuna óctuple esta semana.",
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
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch (e) {}
}

// Toast helper
const toastEl = document.getElementById("demoToast");
let toastTimer = null;
function showToast(msg) {
  if (!toastEl) return;
  toastEl.textContent = msg;
  toastEl.classList.add("visible");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toastEl.classList.remove("visible"), 3200);
}

// =========================================================================
// Theme Switcher ("¿En qué color la prefiere?")
// =========================================================================
const THEME_COLORS = { sage: "#1f4e43", ocean: "#1b4d7e", terracotta: "#9c4427", plum: "#5b356b" };

function applyTheme(theme) {
  state.theme = theme;
  if (theme === "sage") {
    document.body.removeAttribute("data-theme");
  } else {
    document.body.setAttribute("data-theme", theme);
  }
  const meta = document.getElementById("metaThemeColor");
  if (meta) meta.setAttribute("content", THEME_COLORS[theme] || "#1f4e43");
  document.querySelectorAll(".swatch").forEach((sw) => {
    sw.classList.toggle("active", sw.dataset.theme === theme);
  });
  saveState();
}

const themeToggleBtn = document.getElementById("themeToggleBtn");
const themePalettePanel = document.getElementById("themePalettePanel");
if (themeToggleBtn && themePalettePanel) {
  themeToggleBtn.addEventListener("click", () => themePalettePanel.classList.toggle("open"));
  document.querySelectorAll(".swatch").forEach((sw) => {
    sw.addEventListener("click", () => {
      applyTheme(sw.dataset.theme);
      showToast(`Color actualizado a ${sw.title}`);
    });
  });
}

// =========================================================================
// Public Services Grid
// =========================================================================
function renderPublicServices() {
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

// =========================================================================
// Client Portal
// =========================================================================
function renderPortal() {
  const loggedOut = document.getElementById("portalLoggedOutView");
  const loggedIn = document.getElementById("portalLoggedInView");
  if (!loggedOut || !loggedIn) return;

  if (state.tutor.loggedIn) {
    loggedOut.style.display = "none";
    loggedIn.style.display = "block";
    document.getElementById("tutorNameDisplay").textContent = state.tutor.name;
    document.getElementById("tutorEmailDisplay").textContent = state.tutor.email;
    const initials = state.tutor.name.split(" ").map((w) => w[0]).join("").slice(0, 2).toUpperCase();
    document.getElementById("tutorInitials").textContent = initials || "TU";
  } else {
    loggedOut.style.display = "block";
    loggedIn.style.display = "none";
  }

  // Pet pills
  const petList = document.getElementById("portalPetList");
  const tutorPets = state.patients.filter((p) => p.tutor.toLowerCase() === state.tutor.name.toLowerCase());
  const visiblePets = tutorPets.length ? tutorPets : state.patients.slice(0, 2);
  if (!visiblePets.some((p) => p.id === state.selectedPetId)) {
    state.selectedPetId = visiblePets[0]?.id;
  }

  petList.innerHTML = visiblePets
    .map(
      (p) => `<button type="button" class="pet-pill ${p.id === state.selectedPetId ? "active" : ""}" data-pet-id="${p.id}">${p.avatar} ${p.name}</button>`
    )
    .join("");

  petList.querySelectorAll(".pet-pill").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.selectedPetId = btn.dataset.petId;
      saveState();
      renderPortal();
    });
  });

  // Active Pet Card
  const pet = state.patients.find((p) => p.id === state.selectedPetId) || state.patients[0];
  if (!pet) return;

  const hasDue = pet.vaccines.some((v) => v.due);
  document.getElementById("petAvatar").textContent = pet.avatar;
  document.getElementById("petNameDisplay").textContent = pet.name;
  const badge = document.getElementById("petStatusBadge");
  badge.textContent = hasDue ? "Vacuna próxima a vencer" : "Vacunas al día";
  badge.className = hasDue ? "pill-warn" : "pill-ok";
  document.getElementById("petMetaDisplay").textContent = `${pet.breed} · ${pet.age} · Chip ${pet.chip}`;
  document.getElementById("petWeightDisplay").textContent = pet.weight;
  document.getElementById("petSpeciesChip").textContent = pet.species;

  const nextAppt = state.appointments.find(
    (a) => a.pet.toLowerCase() === pet.name.toLowerCase() && a.status !== "Atendida" && a.status !== "Cancelada"
  );
  if (nextAppt) {
    document.getElementById("petNextApptTitle").textContent = nextAppt.service;
    document.getElementById("petNextApptDate").textContent = `${nextAppt.date} · ${nextAppt.time} hrs`;
    document.getElementById("petNextApptVet").textContent = nextAppt.vet;
  } else {
    document.getElementById("petNextApptTitle").textContent = "Sin citas pendientes";
    document.getElementById("petNextApptDate").textContent = "Puedes reservar cuando gustes";
    document.getElementById("petNextApptVet").textContent = "Disponible online";
  }

  document.getElementById("petVaccinesList").innerHTML = pet.vaccines
    .map(
      (v) => `
      <div class="vaccine-row">
        <div>
          <strong>${v.name}</strong>
          <span>Registrada: ${v.date}</span>
        </div>
        <span class="${v.due ? "pill-warn" : "pill-ok"}">${v.status}</span>
      </div>`
    )
    .join("");
}

// Portal Auth Tabs & Form
let authMode = "login";
document.querySelectorAll(".auth-tab").forEach((tab) => {
  tab.addEventListener("click", () => {
    authMode = tab.dataset.authTab;
    document.querySelectorAll(".auth-tab").forEach((t) => t.classList.toggle("active", t === tab));
    document.getElementById("authNameWrap").style.display = authMode === "register" ? "block" : "none";
    document.getElementById("authTitle").textContent = authMode === "register" ? "Crear cuenta de Tutor" : "Acceso para Tutores";
    document.getElementById("authSubmitBtn").textContent = authMode === "register" ? "Registrarme e ingresar" : "Entrar al portal";
  });
});

document.getElementById("portalAuthForm")?.addEventListener("submit", (e) => {
  e.preventDefault();
  const email = document.getElementById("authEmailInput").value.trim() || "camila.soto@ejemplo.cl";
  const name =
    authMode === "register"
      ? document.getElementById("authNameInput").value.trim() || "Nuevo Tutor"
      : email.includes("camila") ? "Camila Soto" : email.split("@")[0];
  state.tutor = { loggedIn: true, name, email };
  saveState();
  renderPortal();
  showToast(`¡Bienvenido/a, ${name}!`);
});

document.getElementById("portalLogoutBtn")?.addEventListener("click", () => {
  state.tutor.loggedIn = false;
  saveState();
  renderPortal();
  showToast("Sesión cerrada");
});

function handlePrintCarnet() {
  showToast("Preparando Carnet Digital de Vacunas para imprimir / guardar PDF...");
  setTimeout(() => window.print(), 300);
}
document.getElementById("printCarnetBtn")?.addEventListener("click", handlePrintCarnet);
document.getElementById("printCarnetTopBtn")?.addEventListener("click", handlePrintCarnet);

// =========================================================================
// Admin Dashboard
// =========================================================================
const STATUS_CYCLE = ["Confirmada", "En consulta", "Atendida", "Cancelada"];

function statusPillClass(st) {
  if (st === "Atendida") return "pill-ok";
  if (st === "En consulta") return "pill-info";
  if (st === "Cancelada") return "pill-cancel";
  return "pill-warn";
}

function cycleAppointmentStatus(id) {
  const appt = state.appointments.find((a) => a.id === id);
  if (!appt) return;
  const idx = STATUS_CYCLE.indexOf(appt.status);
  appt.status = STATUS_CYCLE[(idx + 1) % STATUS_CYCLE.length];
  saveState();
  renderAll();
  showToast(`Cita de ${appt.pet} actualizada a "${appt.status}"`);
}

function renderAdmin() {
  // KPIs & counts
  const attendedCount = state.appointments.filter((a) => a.status === "Atendida").length;
  const vaccinesDue = state.patients.reduce((acc, p) => acc + p.vaccines.filter((v) => v.due).length, 0);
  const unreadMsgs = state.messages.filter((m) => !m.read).length;

  document.getElementById("kpiAppts").textContent = state.appointments.length;
  document.getElementById("kpiAttended").textContent = `${attendedCount} atendida(s) hoy`;
  document.getElementById("kpiPatients").textContent = state.patients.length;
  document.getElementById("kpiVaccinesDue").textContent = vaccinesDue;
  document.getElementById("kpiMessages").textContent = state.messages.length;
  document.getElementById("navPetCount").textContent = state.patients.length;
  document.getElementById("navMsgCount").textContent = unreadMsgs || state.messages.length;

  // Summary Table
  const sumBody = document.getElementById("adminSummaryTableBody");
  sumBody.innerHTML = state.appointments
    .map(
      (a) => `
      <tr>
        <td><strong>${a.time}</strong> <small class="muted">${a.date.slice(5)}</small></td>
        <td><strong>${a.pet}</strong> · ${a.tutor}</td>
        <td>${a.service}</td>
        <td>${a.vet}</td>
        <td><button type="button" class="${statusPillClass(a.status)} status-click" data-cycle-id="${a.id}">${a.status} ↻</button></td>
      </tr>`
    )
    .join("");

  // Agenda Table (filtered)
  const filter = document.getElementById("agendaFilterSelect")?.value || "Todas";
  const filteredAppts = filter === "Todas" ? state.appointments : state.appointments.filter((a) => a.status === filter);
  const agendaBody = document.getElementById("adminAgendaTableBody");
  agendaBody.innerHTML = filteredAppts
    .map(
      (a) => `
      <tr>
        <td><strong>${a.date}</strong> · ${a.time}</td>
        <td><strong>${a.pet}</strong> · ${a.tutor}</td>
        <td>${a.service}</td>
        <td>${a.vet}</td>
        <td><button type="button" class="${statusPillClass(a.status)} status-click" data-cycle-id="${a.id}">${a.status} ↻</button></td>
        <td><button type="button" class="link-btn" data-delete-apt="${a.id}">Eliminar</button></td>
      </tr>`
    )
    .join("");

  document.querySelectorAll("[data-cycle-id]").forEach((btn) => {
    btn.addEventListener("click", () => cycleAppointmentStatus(btn.dataset.cycleId));
  });
  document.querySelectorAll("[data-delete-apt]").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.appointments = state.appointments.filter((a) => a.id !== btn.dataset.deleteApt);
      saveState();
      renderAll();
      showToast("Cita eliminada de la agenda");
    });
  });

  // Patients Grid
  const q = (document.getElementById("patientSearchInput")?.value || "").toLowerCase();
  const pts = state.patients.filter(
    (p) => p.name.toLowerCase().includes(q) || p.tutor.toLowerCase().includes(q) || p.breed.toLowerCase().includes(q)
  );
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
          <span class="pill-info">${p.vaccines.length} vac.</span>
        </div>
        <div class="patient-vac-tags">
          ${p.vaccines.map((v) => `<span class="${v.due ? "pill-warn" : "pill-ok"}">${v.name}</span>`).join("")}
        </div>
        <button type="button" class="btn btn-outline btn-sm" data-add-vac="${p.id}">+ Registrar vacuna al día</button>
      </div>`
    )
    .join("");

  pGrid.querySelectorAll("[data-add-vac]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const pet = state.patients.find((p) => p.id === btn.dataset.addVac);
      if (!pet) return;
      pet.vaccines.unshift({
        name: pet.species === "Felino" ? "Refuerzo Triple Felina" : "Refuerzo Óctuple Canina",
        date: "Hoy",
        status: "Vigente",
        due: false
      });
      saveState();
      renderAll();
      showToast(`Vacuna registrada para ${pet.name} (actualizada en el Portal de Clientes)`);
    });
  });

  // Services Editor
  const sEditor = document.getElementById("adminServicesEditor");
  sEditor.innerHTML = state.services
    .map(
      (s) => `
      <div class="service-edit-row">
        <input type="text" value="${s.name}" data-srv-name="${s.id}" />
        <input type="text" value="${s.price}" data-srv-price="${s.id}" />
        <button type="button" class="btn btn-primary btn-sm" data-save-srv="${s.id}">Guardar</button>
      </div>`
    )
    .join("");

  sEditor.querySelectorAll("[data-save-srv]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const id = btn.dataset.saveSrv;
      const srv = state.services.find((s) => s.id === id);
      if (!srv) return;
      srv.name = document.querySelector(`[data-srv-name="${id}"]`).value.trim() || srv.name;
      srv.price = document.querySelector(`[data-srv-price="${id}"]`).value.trim() || srv.price;
      saveState();
      renderPublicServices();
      showToast(`Servicio "${srv.name}" actualizado en la web pública (${srv.price})`);
    });
  });

  // Messages
  const mList = document.getElementById("adminMessagesList");
  mList.innerHTML = state.messages
    .map(
      (m) => `
      <div class="msg-card ${m.read ? "" : "unread"}">
        <div class="msg-head">
          <strong>${m.name} · <span class="muted">${m.pet}</span></strong>
          <span class="small-text muted">${m.date}</span>
        </div>
        <p class="small-text muted" style="margin:0 0 0.4rem;">${m.service} · ${m.email}</p>
        <p style="margin:0 0 0.6rem; font-size:0.9rem;">${m.text}</p>
        ${m.read ? '<span class="pill-ok">Leída</span>' : `<button type="button" class="link-btn" data-mark-read="${m.id}">Marcar como leída ✓</button>`}
      </div>`
    )
    .join("");

  mList.querySelectorAll("[data-mark-read]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const msg = state.messages.find((m) => m.id === btn.dataset.markRead);
      if (msg) msg.read = true;
      saveState();
      renderAdmin();
    });
  });
}

// Admin Sidebar Tabs
document.querySelectorAll(".admin-nav-item").forEach((btn) => {
  btn.addEventListener("click", () => {
    const tab = btn.dataset.adminTab;
    document.querySelectorAll(".admin-nav-item").forEach((b) => b.classList.toggle("active", b === btn));
    document.querySelectorAll(".admin-tab-panel").forEach((p) => p.classList.toggle("active", p.id === `adminTab-${tab}`));
  });
});

document.getElementById("agendaFilterSelect")?.addEventListener("change", renderAdmin);
document.getElementById("patientSearchInput")?.addEventListener("input", renderAdmin);

// =========================================================================
// Modals (Booking + New Patient) & Contact Form
// =========================================================================
function openModal(id) {
  document.getElementById(id)?.classList.add("open");
}
function closeModal(id) {
  document.getElementById(id)?.classList.remove("open");
}

document.querySelectorAll("[data-close-modal]").forEach((btn) => {
  btn.addEventListener("click", () => closeModal(btn.dataset.closeModal));
});
document.querySelectorAll(".modal-backdrop").forEach((bg) => {
  bg.addEventListener("click", (e) => {
    if (e.target === bg) bg.classList.remove("open");
  });
});

document.querySelectorAll(".open-booking-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    const preSrv = btn.dataset.service;
    if (preSrv) document.getElementById("bkService").value = preSrv;
    const today = new Date().toISOString().split("T")[0];
    const dateInput = document.getElementById("bkDate");
    if (dateInput && !dateInput.value) dateInput.value = today;
    openModal("bookingModal");
  });
});

document.getElementById("bookingForm")?.addEventListener("submit", (e) => {
  e.preventDefault();
  const newApt = {
    id: "apt-" + Date.now(),
    date: document.getElementById("bkDate").value,
    time: document.getElementById("bkTime").value,
    pet: document.getElementById("bkPet").value.trim(),
    tutor: document.getElementById("bkTutor").value.trim(),
    service: document.getElementById("bkService").value,
    vet: document.getElementById("bkVet").value,
    status: "Confirmada"
  };
  state.appointments.unshift(newApt);
  saveState();
  renderAll();
  closeModal("bookingModal");
  e.target.reset();
  showToast(`✅ Hora confirmada para ${newApt.pet} (${newApt.time} hrs) — visible en el Panel Admin`);
});

["adminNewPatientBtn", "adminNewPatientBtn2", "openAddPetModalBtn"].forEach((id) => {
  document.getElementById(id)?.addEventListener("click", () => openModal("patientModal"));
});

document.getElementById("patientForm")?.addEventListener("submit", (e) => {
  e.preventDefault();
  const species = document.getElementById("ptSpecies").value;
  const newPet = {
    id: "pet-" + Date.now(),
    name: document.getElementById("ptName").value.trim(),
    species,
    avatar: species === "Felino" ? "🐈" : "🐕",
    breed: document.getElementById("ptBreed").value.trim(),
    weight: document.getElementById("ptWeight").value.trim(),
    age: "Recién registrado",
    chip: "#9560000" + Math.floor(10000000 + Math.random() * 89999999),
    tutor: document.getElementById("ptTutor").value.trim(),
    vaccines: [{ name: "Evaluación inicial", date: "Hoy", status: "Vigente", due: false }]
  };
  state.patients.unshift(newPet);
  state.selectedPetId = newPet.id;
  saveState();
  renderAll();
  closeModal("patientModal");
  e.target.reset();
  showToast(`🐾 Ficha creada para ${newPet.name}`);
});

document.getElementById("publicContactForm")?.addEventListener("submit", (e) => {
  e.preventDefault();
  const msg = {
    id: "msg-" + Date.now(),
    name: document.getElementById("contactName").value.trim(),
    pet: document.getElementById("contactPet").value.trim(),
    email: document.getElementById("contactEmail").value.trim(),
    service: document.getElementById("contactService").value,
    text: document.getElementById("contactMessage").value.trim(),
    date: "Recién enviado",
    read: false
  };
  state.messages.unshift(msg);
  saveState();
  renderAdmin();
  e.target.reset();
  showToast("✉️ Consulta enviada — ya aparece en el Panel Admin → Consultas web");
});

// Reset Demo
document.getElementById("resetDemoBtn")?.addEventListener("click", () => {
  localStorage.removeItem(STORAGE_KEY);
  state = JSON.parse(JSON.stringify(DEFAULT_STATE));
  applyTheme("sage");
  renderAll();
  showToast("↻ Datos de demostración restaurados");
});

// Mobile Menu + PWA Registration
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");
menuToggle?.addEventListener("click", () => navLinks.classList.toggle("open"));
navLinks?.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => navLinks.classList.remove("open")));

if ("serviceWorker" in navigator) {
  navigator.serviceWorker.register("./sw.js").catch(() => {});
}

let deferredPrompt = null;
const installBtn = document.getElementById("installPwaBtn");
window.addEventListener("beforeinstallprompt", (e) => {
  e.preventDefault();
  deferredPrompt = e;
  if (installBtn) installBtn.style.display = "inline-flex";
});
installBtn?.addEventListener("click", async () => {
  if (!deferredPrompt) return;
  deferredPrompt.prompt();
  await deferredPrompt.userChoice;
  deferredPrompt = null;
  installBtn.style.display = "none";
});

function renderAll() {
  renderPublicServices();
  renderPortal();
  renderAdmin();
}

// Init
applyTheme(state.theme || "sage");
renderAll();
