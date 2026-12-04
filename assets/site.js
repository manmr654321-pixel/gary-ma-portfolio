(() => {
  const panels = [...document.querySelectorAll(".panel")];
  const root = document.documentElement;
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  let frame = 0;

  function clamp(value) {
    return Math.max(0, Math.min(1, value));
  }

  function render() {
    frame = 0;
    const viewport = window.innerHeight;
    const scrollable = root.scrollHeight - viewport;
    root.style.setProperty("--reading", scrollable > 0 ? clamp(window.scrollY / scrollable) : 0);

    if (reducedMotion.matches) return;

    const start = viewport * 0.92;
    const travel = viewport * 0.66;
    const progress = panels.map(panel => clamp((start - panel.getBoundingClientRect().top) / travel));
    panels.forEach((panel, index) => {
      const opening = progress[index];
      const remaining = (1 - opening) ** 2;
      panel.style.setProperty("--remaining", remaining.toFixed(3));
      panel.style.setProperty("--content-offset", ((1 - opening) * 28).toFixed(2) + "px");
    });
  }

  function scheduleRender() {
    if (!frame) frame = window.requestAnimationFrame(render);
  }

  window.addEventListener("scroll", scheduleRender, { passive: true });
  window.addEventListener("resize", scheduleRender);
  window.addEventListener("pageshow", scheduleRender);
  reducedMotion.addEventListener("change", scheduleRender);
  render();
})();
