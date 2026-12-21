// Mobile menu toggle
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

if (menuToggle && navLinks) {
  menuToggle.addEventListener("click", () => {
    navLinks.classList.toggle("open");
  });

  navLinks.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("open");
    });
  });
}

// Highlight active navigation link on scroll
const sections = document.querySelectorAll("section[id]");
const navAnchors = document.querySelectorAll(".nav-links a");

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const id = entry.target.getAttribute("id");
        navAnchors.forEach((a) => {
          a.classList.toggle("active", a.getAttribute("href") === `#${id}`);
        });
      }
    });
  },
  { rootMargin: "-35% 0px -55% 0px" }
);

sections.forEach((sec) => observer.observe(sec));

// Subtle demonstrative toast for non-connected buttons
const toast = document.getElementById("demoToast");
let toastTimer = null;

function showDemoToast(label) {
  if (!toast) return;
  toast.textContent = `Vista demostrativa: "${label}" se conecta al contratar el Plan Intermedio.`;
  toast.classList.add("visible");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toast.classList.remove("visible");
  }, 3200);
}

document.querySelectorAll(".demo-action").forEach((btn) => {
  btn.addEventListener("click", (e) => {
    e.preventDefault();
    const label = btn.getAttribute("data-demo") || "Esta función";
    showDemoToast(label);
  });
});
