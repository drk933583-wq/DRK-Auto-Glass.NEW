/* =========================================================
   Scroll effects (all subtle, and switched off for people who
   ask their device to reduce motion)
   - Home: the hero photo moves slower than the page (parallax)
     and the headline drifts up and fades as you scroll away.
   - Other pages: the page title drifts up and fades out.
   Uses requestAnimationFrame + transform/opacity only, so it
   stays smooth on phones.
   ========================================================= */
(function () {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  const heroBg = document.querySelector(".hero__bg");
  const heroCopy = document.querySelector(".hero__copy");
  const hero = document.querySelector(".hero");
  const pageTitle = document.querySelector(".page-hero .container");
  const pageHero = document.querySelector(".page-hero");
  if (!heroBg && !pageTitle) return;

  const clamp = (v, min, max) => Math.min(max, Math.max(min, v));
  // Parallax speed comes from the --hero-parallax CSS variable in styles.css
  let speed = 0.35;
  const readSpeed = () => {
    if (!hero) return;
    const v = parseFloat(getComputedStyle(hero).getPropertyValue("--hero-parallax"));
    speed = isNaN(v) ? 0.35 : v;
  };
  let ticking = false;
  // Sizes are measured once (and on resize), not on every scroll frame
  let heroH = 0, pageHeroH = 0;
  const measure = () => {
    heroH = hero ? hero.offsetHeight : 0;
    pageHeroH = pageHero ? pageHero.offsetHeight : 0;
  };
  let last = "";

  function update() {
    ticking = false;

    if (heroBg && hero) {
      // Past the hero nothing is visible, so stop at the hero's end
      // (instead of freezing wherever the last fast scroll left it)
      const y = clamp(window.scrollY, 0, heroH);
      // Whole pixels only: half-pixel moves make the photo shimmer
      const bgY = Math.round(y * speed);
      const copyY = Math.round(-y * 0.15);
      const p = clamp(y / (heroH * 0.5), 0, 1);
      const key = bgY + "|" + copyY + "|" + p.toFixed(3);
      if (key !== last) { // skip frames where nothing changed
        last = key;
        heroBg.style.transform = `translate3d(0, ${bgY}px, 0) scale(1.06)`;
        heroCopy.style.transform = `translate3d(0, ${copyY}px, 0)`;
        heroCopy.style.opacity = String(1 - p * 0.9);
      }
    }

    if (pageTitle && pageHero) {
      const p = clamp(window.scrollY / pageHeroH, 0, 1);
      pageTitle.style.transform = `translate3d(0, ${Math.round(-p * 48)}px, 0)`;
      pageTitle.style.opacity = String(1 - p);
    }
  }

  window.addEventListener("scroll", () => {
    if (!ticking) { ticking = true; requestAnimationFrame(update); }
  }, { passive: true });
  window.addEventListener("resize", () => { readSpeed(); measure(); update(); });
  window.addEventListener("load", () => { measure(); update(); }); // after fonts/images settle
  readSpeed();
  measure();
  update();
})();
