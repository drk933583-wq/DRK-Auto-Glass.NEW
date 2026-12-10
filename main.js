/* =========================================================
   Shared on every page (runs after layout.js):
   language switch, mobile menu, hotline, socials, year.
   ========================================================= */
(function () {
  const { config, i18n } = DK;

  // Language buttons
  document.querySelectorAll("[data-set-lang]").forEach((btn) => {
    btn.addEventListener("click", () => i18n.set(btn.dataset.setLang));
  });

  // Hotline number everywhere it appears
  document.querySelectorAll("[data-hotline]").forEach((el) => {
    if (el.tagName === "A") el.href = "tel:" + config.hotline;
    const text = el.querySelector("[data-hotline-text]") || el;
    text.textContent = config.hotline;
  });

  // Email and WhatsApp links (contact page)
  document.querySelectorAll("[data-email]").forEach((a) => {
    a.href = "mailto:" + config.email;
    a.textContent = config.email;
  });
  document.querySelectorAll("[data-whatsapp]").forEach((a) => {
    a.href = "https://wa.me/" + config.whatsappNumber;
  });

  // Social links
  document.querySelectorAll("[data-social]").forEach((a) => {
    const url = config.social[a.dataset.social];
    if (url) a.href = url;
  });

  // Current year in footer
  document.querySelectorAll("[data-year]").forEach((el) => { el.textContent = new Date().getFullYear(); });

  // Mobile menu
  const header = document.querySelector(".site-header");
  const toggle = document.querySelector(".menu-toggle");
  function setMenu(open) {
    if (!header || !toggle) return;
    header.classList.toggle("is-open", open);
    toggle.setAttribute("aria-expanded", String(open));
  }
  if (toggle) {
    toggle.addEventListener("click", () => setMenu(!header.classList.contains("is-open")));
    document.querySelectorAll(".site-nav a").forEach((a) => a.addEventListener("click", () => setMenu(false)));
    document.addEventListener("keydown", (e) => { if (e.key === "Escape") setMenu(false); });
    window.matchMedia("(min-width: 960px)").addEventListener("change", () => setMenu(false));
  }

  // Expose header height as a CSS variable (hero sits under the glass header)
  function syncHeader() {
    if (header) document.documentElement.style.setProperty("--header-h", header.offsetHeight + "px");
  }
  syncHeader();
  window.addEventListener("resize", syncHeader);

  i18n.apply();
})();
