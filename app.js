(function () {
  "use strict";
  var STORAGE_TASKS = "interncircle02.tasks";
  var STORAGE_STAGE = "interncircle02.stage";
  var STORAGE_CAT   = "interncircle02.category";

  var reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
  var isTouch = matchMedia("(hover: none)").matches;

  var CAT_ORDER = ["science", "social", "maths", "coding", "work"];
  var CATS = {
    science: { label: "Science" }, social: { label: "Social" },
    maths: { label: "Maths" }, coding: { label: "Coding" }, work: { label: "Work" }
  };
  var CAT_COLORS = {
    science: "#00e8cc", social: "#ffd60a", maths: "#0cc7ff", coding: "#b98aff", work: "#ff5a8e"
  };
  var STAGES = {
    school:  { lede: "Homework, revision and reminders — saved right in your browser.", placeholder: "e.g. Revise chapter 5" },
    college: { lede: "Assignments, labs and deadlines — saved right in your browser.", placeholder: "e.g. Submit lab report" },
    work:    { lede: "Tasks, follow-ups and reminders — saved right in your browser.", placeholder: "e.g. Send weekly status update" }
  };
  var TIPS = [
    "Break big tasks into three smaller ones — they're easier to start.",
    "Add one task per subject. Filtering later is easier than editing later.",
    "Finish one task before opening the next tab.",
    "If a task feels vague, rewrite it as a verb — \"email Mr. Rao about the lab\".",
    "Clear completed tasks at the end of the day to keep the list short."
  ];
  var ICONS = {
    science: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="1.6" fill="currentColor" stroke="none"/><ellipse cx="12" cy="12" rx="9.5" ry="4.2"/><ellipse cx="12" cy="12" rx="9.5" ry="4.2" transform="rotate(60 12 12)"/><ellipse cx="12" cy="12" rx="9.5" ry="4.2" transform="rotate(120 12 12)"/></svg>',
    social:  '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M3 12h18"/><path d="M12 3c3.2 3 3.2 15 0 18"/><path d="M12 3c-3.2 3-3.2 15 0 18"/></svg>',
    maths:   '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M17 5H7l5 7-5 7h10"/></svg>',
    coding:  '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M8 6l-5 6 5 6"/><path d="M16 6l5 6-5 6"/></svg>',
    work:    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="7" width="18" height="13" rx="2"/><path d="M9 7V5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2"/><path d="M3 13h18"/></svg>'
  };

  var form         = document.getElementById("task-form");
  var input        = document.getElementById("task-input");
  var list         = document.getElementById("task-list");
  var statusEl     = document.getElementById("status");
  var emptyState   = document.getElementById("empty-state");
  var catFiltersEl = document.getElementById("cat-filters");
  var statsEl      = document.getElementById("stats");
  var filterBtns   = document.querySelectorAll("[data-filter]");
  var stageBtns    = document.querySelectorAll("[data-stage]");
  var pickBtns     = document.querySelectorAll("[data-pick]");
  var ledeEl       = document.getElementById("appLede");
  var dateEl       = document.getElementById("dateLine");

  var progressNum      = document.getElementById("progressNum");
  var progressDetail   = document.getElementById("progressDetail");
  var progressFill     = document.querySelector(".progress__fill");
  var breakdownEl      = document.getElementById("breakdown");
  var breakdownEmptyEl = document.getElementById("breakdownEmpty");
  var tipTextEl        = document.getElementById("tipText");
  var footerCountEl    = document.getElementById("footerCount");

  var tasks = load();
  var filter = "all";
  var catFilter = "all";
  var savedCat = null, savedStage = null;
  try { savedCat = localStorage.getItem(STORAGE_CAT); savedStage = localStorage.getItem(STORAGE_STAGE); } catch (e) {}
  var currentCat = CATS[savedCat] ? savedCat : "science";
  var currentStage = STAGES[savedStage] ? savedStage : "school";

  /* confetti */
  var confettiCanvas = document.getElementById("confetti");
  var confettiCtx = confettiCanvas.getContext("2d");
  var confettiParticles = [];
  var confettiRunning = false;
  function resizeConfetti() {
    var dpr = Math.min(window.devicePixelRatio || 1, 2);
    confettiCanvas.width = window.innerWidth * dpr;
    confettiCanvas.height = window.innerHeight * dpr;
    confettiCanvas.style.width = window.innerWidth + "px";
    confettiCanvas.style.height = window.innerHeight + "px";
    confettiCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }
  resizeConfetti();
  window.addEventListener("resize", resizeConfetti);

  var CONFETTI_COLORS = ["#ff7a59", "#b98aff", "#0cc7ff", "#34d399", "#ffd60a", "#ff5a8e"];
  function fireConfetti(x, y, baseColor, count) {
    if (reduceMotion) return;
    count = count || 36;
    var palette = [baseColor].concat(CONFETTI_COLORS);
    for (var i = 0; i < count; i++) {
      var angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.5;
      var speed = 3.5 + Math.random() * 6;
      confettiParticles.push({
        x: x, y: y, vx: Math.cos(angle) * speed, vy: Math.sin(angle) * speed - 3,
        size: 4 + Math.random() * 5, color: palette[Math.floor(Math.random() * palette.length)],
        rotation: Math.random() * Math.PI * 2, rotationSpeed: (Math.random() - 0.5) * 0.35,
        life: 1, gravity: 0.22, drag: 0.985
      });
    }
    if (!confettiRunning) { confettiRunning = true; requestAnimationFrame(confettiTick); }
  }
  function confettiTick() {
    confettiCtx.clearRect(0, 0, window.innerWidth, window.innerHeight);
    for (var i = confettiParticles.length - 1; i >= 0; i--) {
      var p = confettiParticles[i];
      p.vy += p.gravity; p.vx *= p.drag; p.vy *= p.drag;
      p.x += p.vx; p.y += p.vy; p.rotation += p.rotationSpeed; p.life -= 0.018;
      if (p.life <= 0) { confettiParticles.splice(i, 1); continue; }
      confettiCtx.save();
      confettiCtx.globalAlpha = Math.max(0, p.life);
      confettiCtx.translate(p.x, p.y);
      confettiCtx.rotate(p.rotation);
      confettiCtx.fillStyle = p.color;
      confettiCtx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size);
      confettiCtx.restore();
    }
    if (confettiParticles.length > 0) requestAnimationFrame(confettiTick);
    else confettiRunning = false;
  }

  /* pointer parallax */
  if (!reduceMotion && !isTouch) {
    window.addEventListener("pointermove", function (e) {
      var px = (e.clientX / window.innerWidth - 0.5);
      var py = (e.clientY / window.innerHeight - 0.5);
      document.documentElement.style.setProperty("--px", px.toFixed(3));
      document.documentElement.style.setProperty("--py", py.toFixed(3));
    }, { passive: true });
    window.addEventListener("pointerleave", function () {
      document.documentElement.style.setProperty("--px", "0");
      document.documentElement.style.setProperty("--py", "0");
    });
  }

  function attachTilt(el, maxDeg) {
    if (reduceMotion || isTouch) return;
    el.addEventListener("pointermove", function (e) {
      var r = el.getBoundingClientRect();
      var x = (e.clientX - r.left) / r.width - 0.5;
      var y = (e.clientY - r.top) / r.height - 0.5;
      el.style.transform = "perspective(900px) rotateX(" + (-y * maxDeg).toFixed(2) + "deg) rotateY(" + (x * maxDeg).toFixed(2) + "deg) translateY(-2px)";
    });
    el.addEventListener("pointerleave", function () { el.style.transform = ""; });
  }

  function load() {
    try {
      var raw = localStorage.getItem(STORAGE_TASKS);
      if (!raw) return [];
      var parsed = JSON.parse(raw);
      if (!Array.isArray(parsed)) return [];
      return parsed.filter(function (t) { return t && typeof t.id === "number" && typeof t.text === "string" && typeof t.done === "boolean"; })
        .map(function (t) { if (!CATS[t.category]) t.category = "work"; return t; });
    } catch (e) { return []; }
  }
  function save() { try { localStorage.setItem(STORAGE_TASKS, JSON.stringify(tasks)); } catch (e) {} }
  function nextId() { return tasks.length === 0 ? 1 : Math.max.apply(null, tasks.map(function (t) { return t.id; })) + 1; }

  function add(text) {
    var trimmed = text.trim();
    if (!trimmed) return;
    tasks.push({ id: nextId(), text: trimmed, done: false, category: currentCat });
    save(); render();
  }
  function toggle(id) {
    var t = tasks.find(function (x) { return x.id === id; });
    if (!t) return; t.done = !t.done; save(); render(); return t;
  }
  function remove(id) { tasks = tasks.filter(function (x) { return x.id !== id; }); save(); render(); }
  function clearCompleted() {
    var removedCount = tasks.filter(function (x) { return x.done; }).length;
    tasks = tasks.filter(function (x) { return !x.done; });
    save(); render();
    if (removedCount > 0) fireConfetti(window.innerWidth / 2, 200, "#b98aff", 30);
  }
  function setPick(cat) {
    if (!CATS[cat]) return;
    currentCat = cat; try { localStorage.setItem(STORAGE_CAT, cat); } catch (e) {}
    form.dataset.cat = cat;
    pickBtns.forEach(function (b) {
      var on = b.dataset.pick === cat;
      b.classList.toggle("is-active", on);
      b.setAttribute("aria-pressed", String(on));
    });
  }
  function setStage(stage) {
    if (!STAGES[stage]) stage = "school";
    currentStage = stage; try { localStorage.setItem(STORAGE_STAGE, stage); } catch (e) {}
    ledeEl.textContent = STAGES[stage].lede;
    input.placeholder = STAGES[stage].placeholder;
    stageBtns.forEach(function (b) {
      var on = b.dataset.stage === stage;
      b.classList.toggle("is-active", on);
      b.setAttribute("aria-pressed", String(on));
    });
  }

  function visibleTasks() {
    return tasks.filter(function (t) {
      if (filter === "active" && t.done) return false;
      if (filter === "completed" && !t.done) return false;
      if (catFilter !== "all" && t.category !== catFilter) return false;
      return true;
    });
  }
  function emptyMessage() {
    var catName = catFilter !== "all" ? CATS[catFilter].label + " " : "";
    if (tasks.length === 0) return "Pick a subject and add your first task above.";
    if (catFilter !== "all" && filter === "all") return "No " + catName + "tasks yet.";
    if (filter === "active") return "No active " + catName + "tasks — you're all caught up.";
    if (filter === "completed") return "No completed " + catName + "tasks yet.";
    return "Nothing to show.";
  }

  function renderStats() {
    statsEl.innerHTML = "";
    if (tasks.length === 0) { statsEl.hidden = true; return; }
    statsEl.hidden = false;
    var counts = {};
    tasks.forEach(function (t) { counts[t.category] = (counts[t.category] || 0) + 1; });
    CAT_ORDER.filter(function (c) { return counts[c]; }).forEach(function (cat) {
      var span = document.createElement("span");
      span.className = "stat"; span.dataset.cat = cat;
      var dot = document.createElement("span"); dot.className = "dot"; span.appendChild(dot);
      var label = document.createElement("span"); label.textContent = CATS[cat].label; span.appendChild(label);
      var cnt = document.createElement("span"); cnt.className = "stat__count"; cnt.textContent = String(counts[cat]); span.appendChild(cnt);
      statsEl.appendChild(span);
    });
  }

  function makeCatChip(value, label, count) {
    var btn = document.createElement("button");
    btn.type = "button"; btn.dataset.catfilter = value;
    if (value !== "all") btn.dataset.cat = value;
    var on = catFilter === value;
    if (on) btn.className = "is-active";
    btn.setAttribute("aria-pressed", String(on));
    if (value !== "all" && ICONS[value]) {
      var iw = document.createElement("span"); iw.innerHTML = ICONS[value]; btn.appendChild(iw.firstChild);
    }
    var text = document.createElement("span"); text.textContent = label; btn.appendChild(text);
    var cnt = document.createElement("span"); cnt.className = "cat-chips__count"; cnt.textContent = String(count); btn.appendChild(cnt);
    btn.addEventListener("click", function () { catFilter = value; render(); });
    return btn;
  }
  function renderCatFilters() {
    catFiltersEl.innerHTML = "";
    if (tasks.length === 0) { catFiltersEl.hidden = true; return; }
    catFiltersEl.hidden = false;
    var counts = {};
    tasks.forEach(function (t) { counts[t.category] = (counts[t.category] || 0) + 1; });
    if (catFilter !== "all" && !counts[catFilter]) catFilter = "all";
    catFiltersEl.appendChild(makeCatChip("all", "All", tasks.length));
    CAT_ORDER.filter(function (c) { return counts[c]; }).forEach(function (cat) {
      catFiltersEl.appendChild(makeCatChip(cat, CATS[cat].label, counts[cat]));
    });
  }

  function deleteIcon() {
    var svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    svg.setAttribute("viewBox", "0 0 24 24"); svg.setAttribute("fill", "none");
    svg.setAttribute("stroke", "currentColor"); svg.setAttribute("stroke-width", "2");
    svg.setAttribute("stroke-linecap", "round"); svg.setAttribute("aria-hidden", "true");
    var path = document.createElementNS("http://www.w3.org/2000/svg", "path");
    path.setAttribute("d", "M6 6l12 12M18 6l-12 12"); svg.appendChild(path);
    return svg;
  }

  function makeItem(task) {
    var li = document.createElement("li");
    li.className = "task" + (task.done ? " is-done" : "");
    li.dataset.id = String(task.id); li.dataset.cat = task.category;

    var check = document.createElement("button");
    check.type = "button"; check.className = "task__check";
    check.setAttribute("aria-label", task.done ? "Mark as not done" : "Mark as done");
    check.setAttribute("aria-pressed", String(task.done));
    check.addEventListener("click", function () {
      var wasDone = task.done;
      var rect = check.getBoundingClientRect();
      toggle(task.id);
      if (!wasDone) fireConfetti(rect.left + rect.width / 2, rect.top + rect.height / 2, CAT_COLORS[task.category] || "#b98aff");
    });

    var body = document.createElement("div"); body.className = "task__body";
    var text = document.createElement("span"); text.className = "task__text"; text.textContent = task.text; body.appendChild(text);
    var meta = document.createElement("span"); meta.className = "task__meta";
    if (ICONS[task.category]) { var iw = document.createElement("span"); iw.innerHTML = ICONS[task.category]; meta.appendChild(iw.firstChild); }
    var mt = document.createElement("span"); mt.textContent = CATS[task.category].label; meta.appendChild(mt); body.appendChild(meta);

    var del = document.createElement("button");
    del.type = "button"; del.className = "task__delete";
    del.setAttribute("aria-label", "Delete task"); del.appendChild(deleteIcon());
    del.addEventListener("click", function () { remove(task.id); });

    li.appendChild(check); li.appendChild(body); li.appendChild(del);
    attachTilt(li, 8);
    return li;
  }

  function renderProgress() {
    var total = tasks.length;
    var done = tasks.filter(function (t) { return t.done; }).length;
    var pct = total === 0 ? 0 : done / total;
    progressFill.style.setProperty("--p", pct.toFixed(3));
    progressNum.textContent = total === 0 ? "—" : Math.round(pct * 100) + "%";
    progressDetail.textContent = total === 0 ? "No tasks yet" : done + " of " + total + " done";
  }

  function renderBreakdown() {
    breakdownEl.innerHTML = "";
    if (tasks.length === 0) { breakdownEl.hidden = true; breakdownEmptyEl.hidden = false; return; }
    breakdownEl.hidden = false; breakdownEmptyEl.hidden = true;
    var counts = {};
    tasks.forEach(function (t) { counts[t.category] = (counts[t.category] || 0) + 1; });
    var present = CAT_ORDER.filter(function (c) { return counts[c]; });
    var max = Math.max.apply(null, present.map(function (c) { return counts[c]; }));
    present.forEach(function (cat) {
      var li = document.createElement("li"); li.dataset.cat = cat;
      var dot = document.createElement("span"); dot.className = "breakdown__dot"; li.appendChild(dot);
      var name = document.createElement("span"); name.className = "breakdown__name"; name.textContent = CATS[cat].label; li.appendChild(name);
      var bar = document.createElement("span"); bar.className = "breakdown__bar";
      var fill = document.createElement("span"); fill.className = "breakdown__fill";
      fill.style.width = (counts[cat] / max * 100).toFixed(1) + "%";
      bar.appendChild(fill); li.appendChild(bar);
      var count = document.createElement("span"); count.className = "breakdown__count"; count.textContent = String(counts[cat]); li.appendChild(count);
      breakdownEl.appendChild(li);
    });
  }

  function render() {
    renderStats(); renderCatFilters();
    var visible = visibleTasks(); list.innerHTML = "";
    if (visible.length === 0) { emptyState.hidden = false; statusEl.textContent = emptyMessage(); }
    else { emptyState.hidden = true; visible.forEach(function (t) { list.appendChild(makeItem(t)); }); }
    renderProgress(); renderBreakdown();
    footerCountEl.textContent = tasks.length === 0 ? "0 tasks" : tasks.length + (tasks.length === 1 ? " task" : " tasks");
  }

  form.addEventListener("submit", function (e) { e.preventDefault(); add(input.value); input.value = ""; input.focus(); });
  pickBtns.forEach(function (btn) { btn.addEventListener("click", function () { setPick(btn.dataset.pick); }); });
  stageBtns.forEach(function (btn) { btn.addEventListener("click", function () { setStage(btn.dataset.stage); }); });
  filterBtns.forEach(function (btn) {
    btn.addEventListener("click", function () {
      filter = btn.dataset.filter;
      filterBtns.forEach(function (b) { var on = b === btn; b.classList.toggle("is-active", on); b.setAttribute("aria-pressed", String(on)); });
      render();
    });
  });

  function renderDate() {
    var d = new Date();
    try { dateEl.textContent = d.toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "long" }); }
    catch (e) { dateEl.textContent = d.toDateString(); }
  }
  function renderTip() { tipTextEl.textContent = TIPS[Math.floor(Math.random() * TIPS.length)]; }

  document.querySelectorAll(".card, .composer").forEach(function (el) { attachTilt(el, 5); });
  renderDate(); renderTip(); setPick(currentCat); setStage(currentStage); render();
})();
