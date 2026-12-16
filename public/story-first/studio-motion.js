(() => {
  const stopKey = "data-motion-active";
  let scrollToken = 0;

  const watch = "IntersectionObserver" in window
    ? new IntersectionObserver((entries) => {
      for (const {target, isIntersecting} of entries) if (isIntersecting) {
        target.setAttribute("data-motion-arrived", "");
        watch.unobserve(target);
      }
    }, {threshold: .2})
    : null;
  const observed = new WeakSet();
  const snapshots = new WeakMap();

  function scan() {
    const home = document.querySelector("[data-story-home]");
    if (!home) return;
    for (const decoration of home.querySelectorAll("[data-motion-trace],[data-home-reveal]")) {
      if (observed.has(decoration)) continue;
      observed.add(decoration);
      if (watch) watch.observe(decoration);
      else decoration.setAttribute("data-motion-arrived", "");
    }
    const track = home.querySelector("[data-motion-track]");
    if (!track) return;
    let state = snapshots.get(track);
    if (!state) {
      state = {stops: Array.from(track.querySelectorAll("[data-motion-stop]")), pct: "", active: null};
      snapshots.set(track,state);
    }
    const marker = window.innerHeight * .54;
    const box = track.getBoundingClientRect();
    const traveled = Math.max(0, Math.min(1, (marker - box.top) / Math.max(1, box.height)));
    const pct = (traveled * 100).toFixed(2) + "%";
    if (state.pct !== pct) {
      track.style.setProperty("--studio-progress", pct);
      state.pct = pct;
    }
    let next = null;
    for (const stop of state.stops) if (stop.getBoundingClientRect().top <= marker) next = stop;
    if (state.active !== next) {
      state.active?.removeAttribute(stopKey);
      next?.setAttribute(stopKey, "");
      state.active = next;
    }
  }

  const schedule = () => {
    if (!scrollToken) scrollToken = requestAnimationFrame(() => {scrollToken = 0;scan();});
  };
  window.addEventListener("scroll", schedule, {passive: true});
  window.addEventListener("resize", schedule, {passive: true});
  window.addEventListener("hashchange", schedule);
  window.addEventListener("pageshow", schedule);
  window.addEventListener("flowcraft:locale", schedule);
  const routeObserver = new MutationObserver(schedule);
  routeObserver.observe(document.body, {subtree: true, childList: true});
  schedule();
})();
