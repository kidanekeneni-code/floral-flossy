/* Floral Flossy — cursor-responsive grass (Phase 6).
   Canvas 2D individual blades, 3 layers. Numbers from Claude via
   docs/ai-help.md: radius 110px, strength (1-d/110)^2, max bend .9rad,
   spring k60/90/130 c7/9/11, wind sines, 1/120 integration, DPR cap 2,
   dt cap 50ms, pause offscreen/hidden, pointer-events none (buttons stay
   clickable), touch release so scroll works, reduced-motion still.
   Static SVG grass from app.js stays as fallback if this file fails. */
(function () {
  "use strict";
  var reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  var LAYERS = [
    { color: "#8FA876", spacing: 9, hMin: 70, hMax: 130, width: 5, k: 60,  c: 7,  push: 0.5 },
    { color: "#5D7F46", spacing: 8, hMin: 55, hMax: 105, width: 6, k: 90,  c: 9,  push: 0.75 },
    { color: "#33552D", spacing: 7, hMin: 35, hMax: 80,  width: 7, k: 130, c: 11, push: 1 }
  ];
  /* Dark feature band: same physics, deeper palette so grass sits in it. */
  var FEATURE_COLORS = ["#5D7F46", "#33552D", "#1d4433"];
  var RADIUS = 110, MAX_BEND = 0.9, STEP = 1 / 120;

  /* Shared pointer (client coords). Touch only counts while pressed and
     not scrolling; released on up/cancel/scroll so page scroll is free. */
  var pointer = { x: -9999, y: -9999, vx: 0, active: false, touch: false, startY: 0, lastX: 0, lastT: 0 };
  function releasePointer() { pointer.active = false; pointer.vx = 0; }
  window.addEventListener("pointermove", function (e) {
    var now = performance.now();
    if (pointer.touch && e.pointerType === "touch" &&
        Math.abs(e.clientY - pointer.startY) > 10) { releasePointer(); return; }
    if (pointer.lastT && now > pointer.lastT) {
      var v = (e.clientX - pointer.lastX) / ((now - pointer.lastT) / 1000);
      pointer.vx = Math.max(-1600, Math.min(1600, v));
    }
    pointer.lastX = e.clientX; pointer.lastT = now;
    pointer.x = e.clientX; pointer.y = e.clientY;
    if (e.pointerType !== "touch") pointer.active = true;
  }, { passive: true });
  window.addEventListener("pointerdown", function (e) {
    pointer.x = e.clientX; pointer.y = e.clientY;
    pointer.lastX = e.clientX; pointer.lastT = performance.now(); pointer.vx = 0;
    pointer.touch = e.pointerType === "touch";
    pointer.startY = e.clientY;
    pointer.active = true;
  }, { passive: true });
  window.addEventListener("pointerup", function (e) {
    if (e.pointerType === "touch") releasePointer();
  }, { passive: true });
  window.addEventListener("pointercancel", releasePointer, { passive: true });
  window.addEventListener("scroll", function () {
    if (pointer.touch) releasePointer();
  }, { passive: true });
  document.addEventListener("mouseleave", releasePointer);
  window.addEventListener("blur", releasePointer);

  function Grass(el) {
    this.el = el;
    this.canvas = document.createElement("canvas");
    this.canvas.className = "grass-canvas";
    this.canvas.setAttribute("aria-hidden", "true");
    el.appendChild(this.canvas);
    this.ctx = this.canvas.getContext("2d");
    this.visible = true;
    this.blades = [];
    this.W = 0; this.H = 0;
    this.colors = el.classList.contains("grass-feature") ? FEATURE_COLORS
      : LAYERS.map(function (l) { return l.color; });
    this.resize();
    el.classList.add("grass-live"); /* CSS hides the SVG fallback now */
  }
  Grass.prototype.resize = function () {
    var w = this.el.clientWidth, h = this.el.clientHeight;
    if (!w || !h) return;
    var dpr = Math.min(window.devicePixelRatio || 1, 2);
    this.W = w; this.H = h;
    this.canvas.width = Math.round(w * dpr);
    this.canvas.height = Math.round(h * dpr);
    this.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    this.build();
    if (reduced) this.draw(0);
  };
  Grass.prototype.build = function () {
    this.blades = [];
    for (var li = 0; li < LAYERS.length; li++) {
      var L = LAYERS[li], count = Math.ceil(this.W / L.spacing) + 2;
      for (var i = 0; i < count; i++) {
        this.blades.push({
          layer: li,
          x: i * L.spacing + (Math.random() - 0.5) * L.spacing,
          h: L.hMin + Math.random() * (L.hMax - L.hMin),
          phase: Math.random() * Math.PI * 2,
          lean: (Math.random() - 0.5) * 0.12,
          a: 0, v: 0
        });
      }
    }
  };
  Grass.prototype.step = function (t, dt) {
    var rect = this.canvas.getBoundingClientRect();
    var px = pointer.x - rect.left, py = pointer.y - rect.top;
    var kick = Math.max(-0.3, Math.min(0.3, pointer.vx * 0.00022));
    var steps = Math.max(1, Math.round(dt / STEP)), h = dt / steps;
    for (var s = 0; s < steps; s++) {
      for (var i = 0; i < this.blades.length; i++) {
        var b = this.blades[i], L = LAYERS[b.layer];
        var target = b.lean
          + Math.sin(t * 1.3 + b.x * 0.012 + b.phase * 0.3) * 0.07
          + Math.sin(t * 2.7 + b.x * 0.031 + b.phase) * 0.025;
        if (pointer.active) {
          var tipX = b.x + Math.sin(b.a) * b.h;
          var tipY = this.H - Math.cos(b.a) * b.h;
          var dx = tipX - px, dy = tipY - py;
          var d = Math.sqrt(dx * dx + dy * dy);
          if (d < RADIUS) {
            var strength = Math.pow(1 - d / RADIUS, 2);
            var dir = dx === 0 ? (pointer.vx < 0 ? -1 : 1) : (dx > 0 ? 1 : -1);
            target += dir * MAX_BEND * strength * L.push;
            target += kick * strength * L.push; /* fast pass kicks harder */
          }
        }
        var acc = L.k * (target - b.a) - L.c * b.v;
        b.v += acc * h;
        b.a += b.v * h;
      }
    }
  };
  Grass.prototype.draw = function () {
    var ctx = this.ctx, H = this.H;
    ctx.clearRect(0, 0, this.W, H);
    for (var li = 0; li < LAYERS.length; li++) {
      var L = LAYERS[li], w = L.width;
      ctx.beginPath();
      for (var i = 0; i < this.blades.length; i++) {
        var b = this.blades[i];
        if (b.layer !== li) continue;
        var a = reduced ? b.lean : b.a;
        var tx = b.x + Math.sin(a) * b.h, ty = H - Math.cos(a) * b.h;
        var cx = b.x + Math.sin(a * 0.55) * b.h * 0.55;
        var cy = H - Math.cos(a * 0.55) * b.h * 0.55;
        ctx.moveTo(b.x - w / 2, H);
        ctx.quadraticCurveTo(cx - w * 0.28, cy, tx, ty);
        ctx.quadraticCurveTo(cx + w * 0.28, cy, b.x + w / 2, H);
        ctx.closePath();
      }
      ctx.fillStyle = this.colors[li];
      ctx.fill();
    }
  };
  Grass.prototype.maxBend = function () {
    var m = 0;
    for (var i = 0; i < this.blades.length; i++) {
      m = Math.max(m, Math.abs(this.blades[i].a));
    }
    return m;
  };

  var instances = [];
  document.querySelectorAll("[data-grass]").forEach(function (el) {
    try { instances.push(new Grass(el)); } catch (e) { /* SVG fallback stays */ }
  });
  if (!instances.length) return;
  window.FloralGrass = { instances: instances, pointer: pointer };

  var resizeTimer = null;
  window.addEventListener("resize", function () {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(function () {
      instances.forEach(function (g) { if (g.el.isConnected) g.resize(); });
      kickLoop();
    }, 120);
  });

  if (reduced) { instances.forEach(function (g) { g.draw(0); }); return; }

  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        instances.forEach(function (g) {
          if (g.el === e.target) g.visible = e.isIntersecting;
        });
      });
      kickLoop();
    }, { rootMargin: "80px" });
    instances.forEach(function (g) { io.observe(g.el); });
  }
  document.addEventListener("visibilitychange", kickLoop);

  var raf = 0, last = 0;
  function anyVisible() {
    return !document.hidden && instances.some(function (g) {
      return g.visible && g.el.isConnected;
    });
  }
  function loop(ts) {
    raf = 0;
    if (!anyVisible()) { last = 0; return; } /* paused offscreen/hidden */
    var dt = last ? Math.min((ts - last) / 1000, 0.05) : STEP; /* dt cap 50ms */
    last = ts;
    var t = ts / 1000;
    instances.forEach(function (g) {
      if (g.visible && g.el.isConnected) { g.step(t, dt); g.draw(); }
    });
    raf = requestAnimationFrame(loop);
  }
  function kickLoop() {
    if (!raf && anyVisible()) raf = requestAnimationFrame(loop);
  }
  kickLoop();
})();
