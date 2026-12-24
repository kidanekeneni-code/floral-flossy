/* Floral Flossy interactions.
   Timings from docs/ai-help.md (Gemini + ChatGPT + AI Studio). */
(function () {
  "use strict";
  var reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---- Layered grass silhouette (SVG blades, 3 depths) ---- */
  function grassSVG(seed, colors) {
    var rnd = seed;
    function rand() { rnd = (rnd * 16807) % 2147483647; return rnd / 2147483647; }
    var layers = "";
    colors.forEach(function (color, li) {
      var base = 200, blades = "";
      var count = 150 - li * 26, hMin = 55 + li * 38, hMax = 120 + li * 42;
      for (var i = 0; i < count; i++) {
        var x = (i / count) * 1440 + rand() * 18 - 9;
        var h = hMin + rand() * (hMax - hMin);
        var lean = (rand() - 0.5) * 40, w = 8 + rand() * 9;
        blades += "M" + x.toFixed(1) + " " + base +
          " Q" + (x + lean * 0.4).toFixed(1) + " " + (base - h * 0.6).toFixed(1) +
          " " + (x + lean).toFixed(1) + " " + (base - h).toFixed(1) +
          " Q" + (x + w * 0.6 + lean * 0.35).toFixed(1) + " " + (base - h * 0.55).toFixed(1) +
          " " + (x + w).toFixed(1) + " " + base + " Z";
      }
      layers += '<g class="layer"><path d="' + blades + '" fill="' + color + '"/></g>';
    });
    return '<svg viewBox="0 0 1440 200" preserveAspectRatio="none" aria-hidden="true">' + layers + "</svg>";
  }
  document.querySelectorAll("[data-grass]").forEach(function (el, i) {
    el.innerHTML = grassSVG(1234 + i * 777, ["#7d9b78", "#2a5942", "#163022"]);
  });

  /* ---- Preloader: 0→100 in ~1.8s, curtain exit, hero overlaps ---- */
  var pre = document.getElementById("preloader");
  var preNum = document.getElementById("preNum");
  function finishPreload() {
    document.body.classList.add("loaded");
    if (pre) {
      pre.classList.add("done");
      setTimeout(function () { pre.remove(); }, 950);
    }
  }
  if (reduced || !pre) {
    if (pre) pre.remove();
    document.body.classList.add("loaded");
  } else {
    var start = null, DUR = 1800;
    (function tick(ts) {
      if (!start) start = ts;
      var p = Math.min((ts - start) / DUR, 1);
      var eased = p < 0.5 ? 2 * p * p : 1 - Math.pow(-2 * p + 2, 2) / 2; /* power2.inOut */
      preNum.textContent = Math.round(eased * 100);
      if (p < 1) requestAnimationFrame(tick);
      else setTimeout(finishPreload, 150);
    })(performance.now());
    setTimeout(function () { if (document.body.classList.contains("loaded") === false) finishPreload(); }, 3200); /* hard fallback */
  }

  /* ---- Toast ---- */
  var toast = document.getElementById("toast"), toastTimer = null;
  function showToast(msg) {
    toast.textContent = msg;
    toast.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { toast.classList.remove("show"); }, 3200);
  }

  /* ---- Pot choice ---- */
  var chosenPot = "Cream";
  var sheetPot = document.getElementById("sheetPot");
  document.querySelectorAll(".pot-pill").forEach(function (pill) {
    pill.addEventListener("click", function () {
      document.querySelectorAll(".pot-pill").forEach(function (p) { p.classList.remove("is-active"); });
      pill.classList.add("is-active");
      chosenPot = pill.getAttribute("data-pot");
      if (sheetPot) sheetPot.textContent = chosenPot;
      showToast(chosenPot + " pot chosen");
    });
  });

  /* ---- Sliding nav indicator + scrollspy ---- */
  var nav = document.querySelector(".pill-nav");
  var indicator = document.querySelector(".nav-indicator");
  var links = Array.prototype.slice.call(document.querySelectorAll(".nav-link"));
  function moveIndicator(link) {
    if (!link || !indicator) return;
    indicator.style.width = link.offsetWidth + "px";
    indicator.style.transform = "translateX(" + link.offsetLeft + "px)";
    links.forEach(function (l) { l.classList.toggle("is-active", l === link); });
  }
  function activeLink() { return nav.querySelector(".nav-link.is-active") || links[0]; }
  links.forEach(function (link) {
    link.addEventListener("click", function () { moveIndicator(link); });
  });
  window.addEventListener("resize", function () { moveIndicator(activeLink()); });
  setTimeout(function () { moveIndicator(activeLink()); }, 60);
  if ("IntersectionObserver" in window) {
    var spy = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (!e.isIntersecting) return;
        var match = links.filter(function (l) { return l.getAttribute("href") === "#" + e.target.id; })[0];
        if (match) moveIndicator(match);
      });
    }, { rootMargin: "-40% 0px -55% 0px" });
    ["home", "products", "order", "contact"].forEach(function (id) {
      var s = document.getElementById(id); if (s) spy.observe(s);
    });
  }

  /* ---- Scroll reveal (once, real fade) ---- */
  var reveals = document.querySelectorAll(".reveal");
  if (reduced || !("IntersectionObserver" in window)) {
    reveals.forEach(function (el) { el.classList.add("in"); });
  } else {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
      });
    }, { threshold: 0.15 });
    reveals.forEach(function (el) { io.observe(el); });
  }

  /* ---- Parallax: plants slow, grass fast (rAF, transform only) ---- */
  var layers = Array.prototype.slice.call(document.querySelectorAll("[data-parallax]"));
  if (!reduced && layers.length) {
    var ticking = false;
    function parallax() {
      var y = window.scrollY || 0;
      layers.forEach(function (el) {
        var f = parseFloat(el.getAttribute("data-parallax")) || 0;
        var rect = el.parentElement.getBoundingClientRect();
        var offset = (window.innerHeight - rect.top) * f * 0.35;
        el.style.translate = "0 " + (-offset).toFixed(1) + "px";
      });
      ticking = false;
    }
    window.addEventListener("scroll", function () {
      if (!ticking) { ticking = true; requestAnimationFrame(parallax); }
    }, { passive: true });
    parallax();
  }

  /* ---- Product rail: drag, wheel, arrows ---- */
  var rail = document.getElementById("rail");
  if (rail) {
    var down = false, startX = 0, startScroll = 0, moved = false;
    rail.addEventListener("pointerdown", function (e) {
      down = true; moved = false; startX = e.clientX; startScroll = rail.scrollLeft;
      rail.classList.add("dragging");
    });
    window.addEventListener("pointermove", function (e) {
      if (!down) return;
      var dx = e.clientX - startX;
      if (Math.abs(dx) > 4) moved = true;
      rail.scrollLeft = startScroll - dx;
    });
    window.addEventListener("pointerup", function () {
      down = false; rail.classList.remove("dragging");
    });
    rail.addEventListener("click", function (e) {
      if (moved) { e.preventDefault(); e.stopPropagation(); moved = false; }
    }, true);
    rail.addEventListener("wheel", function (e) {
      if (Math.abs(e.deltaY) > Math.abs(e.deltaX)) {
        var max = rail.scrollWidth - rail.clientWidth;
        var next = rail.scrollLeft + e.deltaY;
        if (next > 0 && next < max) { e.preventDefault(); rail.scrollLeft = next; }
      }
    }, { passive: false });
    function step(dir) {
      var card = rail.querySelector(".card");
      var w = card ? card.offsetWidth + 26 : 360;
      rail.scrollBy({ left: dir * w, behavior: reduced ? "auto" : "smooth" });
    }
    document.getElementById("railPrev").addEventListener("click", function () { step(-1); });
    document.getElementById("railNext").addEventListener("click", function () { step(1); });
  }

  /* ---- Buy now (cards) / Ask about it ---- */
  document.querySelectorAll("[data-buy]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      showToast(btn.getAttribute("data-buy") + " · " + btn.getAttribute("data-price") +
        " · " + chosenPot + " pot — added");
    });
  });
  document.querySelectorAll("[data-ask]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      showToast("Ask us about light, watering, or the right pot — we reply with care notes.");
    });
  });

  /* ---- Monstera overlay: 450ms open / ~300ms close, Esc, backdrop, focus back ---- */
  var overlay = document.getElementById("overlay");
  var lastFocus = null, qty = 1;
  var qtyNum = document.getElementById("qtyNum");
  function setQty(n) {
    qty = Math.max(1, Math.min(10, n));
    qtyNum.textContent = qty;
  }
  document.getElementById("qtyMinus").addEventListener("click", function () { setQty(qty - 1); });
  document.getElementById("qtyPlus").addEventListener("click", function () { setQty(qty + 1); });

  function openOverlay(trigger) {
    lastFocus = trigger || document.activeElement;
    overlay.hidden = false;
    document.body.style.overflow = "hidden";
    requestAnimationFrame(function () {
      requestAnimationFrame(function () { overlay.classList.add("open"); });
    });
    var close = overlay.querySelector(".sheet-close");
    setTimeout(function () { close.focus(); }, reduced ? 0 : 460);
  }
  function closeOverlay() {
    overlay.classList.add("closing");
    overlay.classList.remove("open");
    setTimeout(function () {
      overlay.hidden = true;
      overlay.classList.remove("closing");
      document.body.style.overflow = "";
      if (lastFocus && lastFocus.focus) lastFocus.focus();
    }, reduced ? 0 : 300);
  }
  document.querySelectorAll("[data-open-monstera]").forEach(function (btn) {
    btn.addEventListener("click", function () { openOverlay(btn); });
  });
  overlay.querySelectorAll("[data-close]").forEach(function (el) {
    el.addEventListener("click", closeOverlay);
  });
  document.addEventListener("keydown", function (e) {
    if (overlay.hidden) return;
    if (e.key === "Escape") closeOverlay();
    if (e.key === "Tab") {
      var focusables = overlay.querySelectorAll("button");
      var first = focusables[0], last = focusables[focusables.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  });
  document.getElementById("sheetBuy").addEventListener("click", function () {
    closeOverlay();
    showToast("Monstera × " + qty + " · " + (1899 * qty) + " · " + chosenPot + " pot — added");
  });
})();
