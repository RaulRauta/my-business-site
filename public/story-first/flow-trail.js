(() => {
  let frame = 0;
  let previousProgress = "";
  let previousTrail;
  let previousStage = "";
  const paint = () => {
    frame = 0;
    const home = document.querySelector("[data-story-home]");
    const trail = home?.querySelector("[data-flow-trail]");
    if (!trail) {
      previousTrail = undefined;
      return;
    }
    const stages = Array.from(trail.querySelectorAll("[data-flow-stage]"));
    const cursor = window.innerHeight * 0.53;
    const box = trail.getBoundingClientRect();
    const atEnd = window.scrollY > 0 && window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 3;
    const progress = atEnd ? "100%" : (100 * Math.min(1, Math.max(0, (cursor - box.top) / Math.max(1, box.height)))).toFixed(2) + "%";
    let active = "";
    for (const stage of stages) {
      if (stage.getBoundingClientRect().top <= cursor) active = stage.id;
    }
    if (atEnd && stages.length) active = stages[stages.length - 1].id;
    if (previousTrail !== trail || previousProgress !== progress) trail.style.setProperty("--traced", progress);
    if (previousTrail !== trail || previousStage !== active) {
      for (const stage of stages) stage.toggleAttribute("data-flow-current", stage.id === active);
      for (const link of home.querySelectorAll("[data-flow-link]")) {
        if (link.hash === `#${active}` && active) link.setAttribute("aria-current", "location");
        else link.removeAttribute("aria-current");
      }
    }
    previousTrail = trail;
    previousProgress = progress;
    previousStage = active;
  };
  const schedule = () => { if (!frame) frame = requestAnimationFrame(paint); };
  window.addEventListener("scroll", schedule, { passive: true });
  window.addEventListener("resize", schedule, { passive: true });
  window.addEventListener("hashchange", schedule);
  window.addEventListener("pageshow", schedule);
  window.addEventListener("flowcraft:locale", schedule);
  document.fonts?.ready.then(schedule);
  schedule();
})();
