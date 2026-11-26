// ===== MENU MOBILE =====
const header = document.getElementById("siteHeader");
const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");

function setMenu(open) {
  navLinks.classList.toggle("is-open", open);
  menuBtn.setAttribute("aria-expanded", String(open));
  menuBtn.setAttribute("aria-label", open ? "Tutup menu" : "Buka menu");
}

menuBtn.addEventListener("click", () => {
  setMenu(!navLinks.classList.contains("is-open"));
});

// Tutup menu setelah link diklik atau saat menekan Escape
navLinks.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => setMenu(false));
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") setMenu(false);
});

// ===== GARIS BAWAH HEADER SAAT SCROLL =====
function onScroll() {
  header.classList.toggle("is-scrolled", window.scrollY > 8);
}
onScroll();
window.addEventListener("scroll", onScroll, { passive: true });

// ===== MENU AKTIF SESUAI BAGIAN YANG SEDANG DILIHAT =====
const menuLinks = [...navLinks.querySelectorAll("a")];
const sections = menuLinks
  .map((link) => document.querySelector(link.getAttribute("href")))
  .filter(Boolean);

if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        menuLinks.forEach((link) => {
          link.classList.toggle(
            "is-active",
            link.getAttribute("href") === `#${entry.target.id}`,
          );
        });
      });
    },
    { rootMargin: "-45% 0px -50% 0px" },
  );

  sections.forEach((section) => observer.observe(section));
}

// ===== FORM KONTAK -> WHATSAPP =====
// Formulir ini tidak butuh server: pesan dibuka di WhatsApp dengan teks siap kirim.
const WHATSAPP_NUMBER = "6285282459579";
const contactForm = document.getElementById("contactForm");
const formHint = document.getElementById("formHint");

contactForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const data = new FormData(contactForm);
  const nama = data.get("nama").trim();
  const email = data.get("email").trim();
  const pesan = data.get("pesan").trim();

  const lines = [`Halo Yosua, saya ${nama}.`];
  if (email) lines.push(`Email saya: ${email}`);
  lines.push("", pesan);

  const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(lines.join("\n"))}`;
  window.open(url, "_blank", "noopener");

  formHint.textContent = "WhatsApp sudah dibuka. Tinggal tekan kirim di sana.";
  contactForm.reset();
});

// ===== BACKGROUND & GLOW BERGANTI WARNA OTOMATIS =====
// Satu variabel --hue dipakai oleh background dan bingkai foto,
// jadi cahaya di sekeliling bingkai selalu senada dengan background.
(function () {
  const root = document.documentElement;
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let hue = 215;
  let last = 0;

  function frame(now) {
    if (now - last > 40) {
      hue = (hue + 0.25) % 360;
      root.style.setProperty("--hue", hue.toFixed(1));
      root.style.setProperty("--spin", ((now / 40) % 360).toFixed(0) + "deg");
      last = now;
    }
    requestAnimationFrame(frame);
  }

  if (!reduce) requestAnimationFrame(frame);
})();
