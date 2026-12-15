// Gia site — small vanilla-JS behaviors: the hero video's reduced-motion
// handling and the "how it works" step picker on the home page.

(function () {
  // Hero clip: always muted and looping; under reduced motion, pause it and
  // let the poster (set as the hero's background) stand in.
  var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)");
  document.querySelectorAll(".motion-hero video").forEach(function (v) {
    v.muted = true;
    function apply() {
      if (reduce && reduce.matches) { v.pause(); return; }
      var p = v.play();
      if (p && p.catch) p.catch(function () {});
    }
    apply();
    if (reduce && reduce.addEventListener) reduce.addEventListener("change", apply);
  });
})();

(function () {
  var stepsEl = document.querySelector(".steps");
  if (!stepsEl) return;

  var flowSteps = [
    { title: "Scan your products", icon: "gia-anim-pump-bottle.svg", body: "Point your camera at the bottle. We log the actives and the start date, so nothing gets fuzzy three months from now." },
    { title: "Upload your photos", icon: "gia-anim-camera-click.svg", body: "New ones, or that messy camera roll from eight months ago. Old photos still count, and we line them up for you." },
    { title: "Add the context", icon: "gia-anim-routine-check.svg", body: "New diet? On your period? Started lifting? Note as much or as little as you feel like, it all sharpens the read." },
    { title: "Let the model analyze", icon: "gia-anim-skin-scan.svg", body: "Our AI reads your photos the same unbiased way every time: no placebo effect, no squinting at photos and guessing." },
    { title: "Stay consistent", icon: "gia-anim-progress-chart.svg", body: "Then just show up. Our model will provide weekly and monthly summaries to show you what's actually moved." }
  ];

  var tabs = Array.prototype.slice.call(stepsEl.querySelectorAll(".step-tab"));
  var numEl = document.getElementById("step-num");
  var titleEl = document.getElementById("step-title");
  var bodyEl = document.getElementById("step-body");
  var iconEl = document.getElementById("step-icon");

  function paint(step, focus) {
    tabs.forEach(function (el, i) {
      var on = i === step;
      el.setAttribute("aria-selected", on ? "true" : "false");
      el.tabIndex = on ? 0 : -1;
      if (on && focus) el.focus();
    });
    numEl.textContent = "Step " + (step + 1) + " of " + flowSteps.length;
    titleEl.textContent = flowSteps[step].title;
    bodyEl.textContent = flowSteps[step].body;
    iconEl.src = "/assets/brand/icons/" + flowSteps[step].icon;
    current = step;
    if (prevBtn) prevBtn.disabled = step === 0;
    if (nextBtn) nextBtn.disabled = step === flowSteps.length - 1;
  }

  var current = 0;
  var prevBtn = stepsEl.querySelector(".step-prev");
  var nextBtn = stepsEl.querySelector(".step-next");
  if (prevBtn) prevBtn.addEventListener("click", function () { if (current > 0) paint(current - 1); });
  if (nextBtn) nextBtn.addEventListener("click", function () { if (current < flowSteps.length - 1) paint(current + 1); });

  tabs.forEach(function (tab, i) {
    tab.addEventListener("click", function () { paint(i); });
    tab.addEventListener("keydown", function (e) {
      var n = tabs.length;
      if (e.key === "ArrowRight") { e.preventDefault(); paint((i + 1) % n, true); }
      else if (e.key === "ArrowLeft") { e.preventDefault(); paint((i - 1 + n) % n, true); }
      else if (e.key === "Home") { e.preventDefault(); paint(0, true); }
      else if (e.key === "End") { e.preventDefault(); paint(n - 1, true); }
    });
  });

  paint(0);
})();

(function () {
  // Phone nav: the Menu button opens and closes the page list.
  var nav = document.querySelector(".site-nav");
  var toggle = nav && nav.querySelector(".nav-toggle");
  if (!toggle) return;
  function set(open) {
    nav.classList.toggle("open", open);
    toggle.setAttribute("aria-expanded", open ? "true" : "false");
    toggle.setAttribute("aria-label", open ? "Close menu" : "Menu");
  }
  toggle.addEventListener("click", function () { set(!nav.classList.contains("open")); });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && nav.classList.contains("open")) { set(false); toggle.focus(); }
  });
  nav.querySelectorAll(".site-nav-links a, .btn").forEach(function (a) {
    a.addEventListener("click", function () { set(false); });
  });
})();

(function () {
  // Quote card: type the tagline out once it scrolls into view.
  var card = document.querySelector(".quote-card");
  if (!card) return;
  var ghost = card.querySelector(".typed-ghost");
  var live = card.querySelector(".typed-live");
  if (!ghost || !live) return;
  var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function showAll() {
    live.innerHTML = ghost.innerHTML;
    card.classList.add("typed-done");
  }
  if (reduce || !("IntersectionObserver" in window)) { showAll(); return; }

  // Flatten the ghost into [{text, em}] runs so <em> keeps its colour while typing.
  var runs = [];
  ghost.childNodes.forEach(function (n) {
    runs.push({ text: n.textContent, em: n.nodeType === 1 && n.tagName === "EM" });
  });
  var caret = document.createElement("span");
  caret.className = "typed-caret";
  live.appendChild(caret);

  function type() {
    var r = 0, i = 0, node = null;
    (function step() {
      if (r >= runs.length) { setTimeout(function () { card.classList.add("typed-done"); }, 500); return; }
      var run = runs[r];
      if (!node) {
        var t = document.createTextNode("");
        if (run.em) { var em = document.createElement("em"); em.appendChild(t); live.insertBefore(em, caret); }
        else live.insertBefore(t, caret);
        node = t;
      }
      var ch = run.text.charAt(i);
      node.data += ch;
      i++;
      if (i >= run.text.length) { r++; i = 0; node = null; }
      var delay = /[,?.]/.test(ch) ? 140 : 20 + Math.random() * 20;
      setTimeout(step, delay);
    })();
  }

  var io = new IntersectionObserver(function (entries) {
    if (entries[0].isIntersecting) { io.disconnect(); setTimeout(type, 150); }
  }, { threshold: 0.6 });
  io.observe(card);
})();
