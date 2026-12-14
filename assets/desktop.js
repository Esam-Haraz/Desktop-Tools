/* Progressive copper presentation with lightweight, accessible motion. */
(() => {
  "use strict";
  const root = document.documentElement;
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  const fine = matchMedia("(hover: hover) and (pointer: fine)");

  function init() {
    // ds.js needs the curtain layers for its circular language-switch wipe.
    // Inject them on every Desktop Tools page before the user can switch languages.
    if (!document.getElementById("ds-curtain")) {
      const curtain = document.createElement("div");
      curtain.className = "ds-curtain";
      curtain.id = "ds-curtain";
      curtain.setAttribute("aria-hidden", "true");
      curtain.innerHTML = `
        <div class="ds-curtain-layer ds-curtain-outer" id="ds-curtain-outer"></div>
        <div class="ds-curtain-layer ds-curtain-inner" id="ds-curtain-inner">
          <span class="ds-curtain-sub" id="ds-curtain-sub">Switching language</span>
          <span class="ds-curtain-label" id="ds-curtain-label">Desktop Tools</span>
        </div>`;
      document.body.append(curtain);
    }

    const background = document.createElement("div");
    background.className = "dt-bg";
    background.setAttribute("aria-hidden", "true");
    background.innerHTML = `<svg viewBox="0 0 1440 1000" preserveAspectRatio="xMidYMid slice" focusable="false">
      <g class="dt-contour">
        <path d="M-180 960C300 1050 160 320 680 490S1180 600 1560-160"/>
        <path d="M-200 980C290 1070 180 350 700 510S1200 620 1580-140" opacity=".55"/>
        <path d="M-160 940C310 1030 140 290 660 470S1160 580 1540-180" opacity=".3"/>
        <path class="dt-contour-glow" d="M-180 960C300 1050 160 320 680 490S1180 600 1560-160"/>
      </g>
      <g class="dt-contour dt-contour-alt">
        <path d="M-180 210C390-180 350 930 960 740S1270 120 1630 290"/>
        <path d="M-180 225C375-170 370 950 970 755S1285 140 1630 305" opacity=".45"/>
        <path class="dt-contour-glow" d="M-180 210C390-180 350 930 960 740S1270 120 1630 290"/>
      </g>
    </svg>`;
    document.body.prepend(background);

    const theme = document.getElementById("ds-theme-toggle");
    if (theme) {
      const label = theme.querySelector("[data-theme-label]");
      if (label) label.hidden = true;
      theme.insertAdjacentHTML("beforeend", `<svg class="dt-theme-icon dt-theme-sun" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5"/></svg><svg class="dt-theme-icon dt-theme-moon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="M20.8 13.1A8.6 8.6 0 0 1 10.9 3.2 8.8 8.8 0 1 0 20.8 13.1Z"/></svg>`);
    }

    function syncPresentation() {
      const ar = root.lang === "ar";
      const nav = document.getElementById("ds-mini-graph");
      const labels = ar ? ["الخدمات", "أدوات ويندوز", "تحليل البيانات", "الملف المهني"] : ["Services Hub", "Desktop Tools", "Data Analysis", "Portfolio"];
      if (nav) {
        nav.setAttribute("aria-label", ar ? "التنقل بين المواقع الأربعة" : "Navigate the four sites");
        nav.querySelectorAll("a").forEach((link, i) => {
          const text = link.querySelector("span:last-child");
          if (labels[i]) {
            if (text) text.textContent = labels[i];
            else link.textContent = labels[i];
          }
        });
      }
      document.querySelectorAll(".ds-section-title").forEach(el => el.classList.add("dt-neon-title"));
      document.querySelectorAll(".sim-tab-btn").forEach(el => el.classList.add("ds-tab-btn"));
    }
    syncPresentation();
    new MutationObserver(syncPresentation).observe(root, {attributes:true, attributeFilter:["lang"]});

    const headings = document.querySelectorAll(".dt-neon-title");
    if ("IntersectionObserver" in window) {
      const observer = new IntersectionObserver(entries => entries.forEach(entry => entry.target.classList.toggle("is-in-view", entry.isIntersecting)), {rootMargin:"50px"});
      headings.forEach(el => observer.observe(el));
    }

    // Smooth the visible scroll indicator independently of ds.js's raw ratio.
    const progressBar = document.querySelector(".ds-top-progress-fill,.ds-mobile-progress-fill");
    let progressFrame = 0;
    let targetProgress = 0;
    let shownProgress = 0;
    let lastProgressTime = 0;
    function animateProgress(time) {
      progressFrame = 0;
      if (document.hidden) { lastProgressTime = 0; return; }
      const elapsed = lastProgressTime ? Math.min(time - lastProgressTime, 48) : 16;
      lastProgressTime = time;
      const blend = 1 - Math.exp(-elapsed / 100);
      shownProgress += (targetProgress - shownProgress) * blend;
      if (Math.abs(targetProgress - shownProgress) < .001) shownProgress = targetProgress;
      progressBar?.style.setProperty("--scroll-progress-smooth", shownProgress.toFixed(4));
      if (shownProgress !== targetProgress) progressFrame = requestAnimationFrame(animateProgress);
      else lastProgressTime = 0;
    }
    function readScrollProgress() {
    // On touchscreens the core already updates the line once per frame.
    if (!fine.matches || innerWidth <= 800) {
      if (progressFrame) cancelAnimationFrame(progressFrame);
      progressFrame = 0;
      progressBar?.style.removeProperty("--scroll-progress-smooth");
      return;
    }
      const maxScroll = Math.max(root.scrollHeight - innerHeight, 0);
      targetProgress = maxScroll ? Math.max(0, Math.min(1, scrollY / maxScroll)) : 0;
      if (reduced.matches) {
        shownProgress = targetProgress;
        progressBar?.style.setProperty("--scroll-progress-smooth", shownProgress.toFixed(4));
        return;
      }
      if (!progressFrame && Math.abs(targetProgress - shownProgress) >= .001) {
        progressFrame = requestAnimationFrame(animateProgress);
      }
    }
    addEventListener("scroll", readScrollProgress, {passive:true});
    addEventListener("resize", readScrollProgress, {passive:true});
    document.addEventListener("visibilitychange", () => {
      if (document.hidden && progressFrame) {
        cancelAnimationFrame(progressFrame);
        progressFrame = 0;
        lastProgressTime = 0;
      } else if (!document.hidden) readScrollProgress();
    });
    reduced.addEventListener("change", readScrollProgress);
    readScrollProgress();

    const controls = ".dt-button,.ds-btn,.ds-icon-btn,.ds-chip-btn,.ds-tab-btn,.sim-step-btn,.contact-route-link";
    document.querySelectorAll(controls).forEach(el => {
      el.classList.add("dt-magnetic");
      if (!el.classList.contains("ds-checkbox")) el.classList.add("dt-sweep");
    });
    const states = new Map();
    let motionFrame = 0;
    let activeControl = null;
    let activeCard = null;
    let previousTime = 0;
    const enabled = () => fine.matches && !reduced.matches && !document.hidden;
    function stateFor(el, card) {
      if (!states.has(el)) states.set(el, {el,card,x:0,y:0,rx:0,ry:0,tx:0,ty:0,trx:0,try:0});
      return states.get(el);
    }
    function settle(el) {
      const state = states.get(el);
      if (state) state.tx = state.ty = state.trx = state.try = 0;
    }
    function animate(time) {
      motionFrame = 0;
      if (!enabled()) { reset(); return; }
      const elapsed = previousTime ? Math.min(time - previousTime, 48) : 16;
      previousTime = time;
      const blend = 1 - Math.exp(-elapsed / 72);
      let moving = false;
      states.forEach((state, el) => {
        for (const [value,target] of [["x","tx"],["y","ty"],["rx","trx"],["ry","try"]]) {
          state[value] += (state[target] - state[value]) * blend;
          if (Math.abs(state[target] - state[value]) < .025) state[value] = state[target];
          else moving = true;
        }
        el.style.setProperty("--mag-x",`${state.x.toFixed(2)}px`);
        el.style.setProperty("--mag-y",`${state.y.toFixed(2)}px`);
        if (state.card) {
          el.style.setProperty("--tilt-x",`${state.rx.toFixed(2)}deg`);
          el.style.setProperty("--tilt-y",`${state.ry.toFixed(2)}deg`);
        }
        if (![state.x,state.y,state.rx,state.ry,state.tx,state.ty,state.trx,state.try].some(Boolean)) states.delete(el);
      });
      if (moving) motionFrame = requestAnimationFrame(animate);
      else previousTime = 0;
    }
    function schedule() {
      if (!motionFrame && enabled()) motionFrame = requestAnimationFrame(animate);
    }
    function target(el,event,card) {
      const bounds = el.getBoundingClientRect();
      const x = Math.max(-1,Math.min(1,(event.clientX-bounds.left)/Math.max(1,bounds.width)*2-1));
      const y = Math.max(-1,Math.min(1,(event.clientY-bounds.top)/Math.max(1,bounds.height)*2-1));
      const state = stateFor(el,card);
      const travel = card ? 4 : el.classList.contains("ds-icon-btn") ? 2 : 9;
      state.tx=x*travel; state.ty=y*travel;
      if (card) { state.trx=-y*4; state.try=x*4; }
      else {
        el.classList.add("dt-magnetic","dt-sweep");
        el.style.setProperty("--sweep-x",`${((x+1)*50).toFixed(1)}%`);
        el.style.setProperty("--sweep-y",`${((y+1)*50).toFixed(1)}%`);
        el.style.setProperty("--sweep-size",`${Math.ceil(Math.hypot(bounds.width,bounds.height)*2)}px`);
      }
    }
    document.addEventListener("pointermove",event => {
      if (!enabled() || event.pointerType === "touch") return;
      const control=event.target.closest(controls);
      const card=event.target.closest("[data-tilt]");
      if (activeControl !== control) settle(activeControl);
      if (activeCard !== card) settle(activeCard);
      activeControl=control; activeCard=card;
      if (control && !control.matches(":disabled")) target(control,event,false);
      if (card) target(card,event,true);
      schedule();
    },{passive:true});
    document.addEventListener("pointerout",event => {
      if (!event.relatedTarget) {
        settle(activeControl); settle(activeCard); activeControl=activeCard=null; schedule();
      }
    });
    function reset() {
      if (motionFrame) cancelAnimationFrame(motionFrame);
      motionFrame=previousTime=0;
      states.forEach(state => ["--mag-x","--mag-y","--tilt-x","--tilt-y"].forEach(key => state.el.style.removeProperty(key)));
      states.clear(); activeControl=activeCard=null;
    }
    function visibility() {
      root.classList.toggle("dt-tab-hidden",document.hidden);
      if (document.hidden) reset();
    }
    document.addEventListener("visibilitychange",visibility);
    reduced.addEventListener("change",reset);
    fine.addEventListener("change",reset);
    visibility();
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded",init,{once:true});
  else init();
})();
