// NOVUS GT-1: the showroom hero (paint picker, colour tour, pointer light), the editions table
// and the test drive form. Link to an edition with ?edition=ember (from the banner, for example).
(function () {
  var EDITIONS = [
    { id: "solar", name: "GT-1 Solar", paint: "Solar Gold", hex: "#e2a622", img: "car-gold",
      character: "Warm gold, softer springs. Built for long, fast days.", power: "620 hp", sprint: "3.1 s", range: "540 km", price: "$148,000" },
    { id: "ember", name: "GT-1 Ember", paint: "Ember Orange", hex: "#f47c28", img: "car-orange",
      character: "Sharper throttle and a louder sound profile.", power: "640 hp", sprint: "3.0 s", range: "520 km", price: "$152,000" },
    { id: "lunar", name: "GT-1 Lunar", paint: "Lunar Silver", hex: "#a9c2c6", img: "car-silver",
      character: "The grand tourer. Quietest cabin, longest range.", power: "580 hp", sprint: "3.4 s", range: "600 km", price: "$139,000" },
    { id: "neon", name: "GT-1 Neon", paint: "Neon Pink", hex: "#e83896", img: "car-pink",
      character: "Lighter forged wheels and quicker steering.", power: "660 hp", sprint: "2.9 s", range: "500 km", price: "$158,000" },
    { id: "pulse", name: "GT-1 Pulse", paint: "Pulse Blue", hex: "#3e86fa", img: "car-blue",
      character: "The flagship, with every performance option as standard.", power: "700 hp", sprint: "2.7 s", range: "480 km", price: "$169,000" }
  ];
  var TOUR_MS = 5000;
  var root = document.documentElement;
  var $ = function (id) { return document.getElementById(id); };
  var esc = function (s) { return String(s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); };
  var reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  var byId = function (id) { return EDITIONS.filter(function (e) { return e.id === id; })[0]; };
  var src = function (e) { return "assets/" + e.img + ".webp"; };
  root.classList.add("js");

  // ---- Build the picker, the table and the form list ----
  $("paints").innerHTML = EDITIONS.map(function (e) {
    return '<button type="button" class="paint" role="radio" aria-checked="false" data-id="' + e.id + '" style="--c:' + e.hex + '">' +
      '<span class="dot" aria-hidden="true"></span>' + esc(e.name.replace("GT-1 ", "")) + '<span class="sr"> (' + esc(e.paint) + ')</span></button>';
  }).join("");
  // Each figure: the real value for screen readers, and a visual copy that can count up
  function num(label, v) { return '<td class="num" data-label="' + label + '"><span class="sr">' + v + '</span><span class="fig" aria-hidden="true" data-to="' + v + '">' + v + '</span></td>'; }
  $("rows").innerHTML = EDITIONS.map(function (e) {
    return '<tr data-id="' + e.id + '" style="--c:' + e.hex + '">' +
      '<td class="ed"><span>' + esc(e.name) + '</span><small>' + esc(e.paint) + '</small></td>' +
      '<td class="char">' + esc(e.character) + '</td>' +
      num("Power", e.power) + num("0–100 km/h", e.sprint) + num("Range", e.range) + num("From", e.price) +
      '<td class="go"><button type="button" data-show="' + e.id + '">Show in showroom<span class="sr"> (' + esc(e.name) + ')</span></button></td></tr>';
  }).join("");
  $("f-edition").innerHTML = EDITIONS.map(function (e) { return '<option value="' + e.id + '">' + esc(e.name + ", " + e.paint) + "</option>"; }).join("") +
    '<option value="undecided">Not sure yet</option>';
  EDITIONS.forEach(function (e) { var i = new Image(); i.src = src(e); });

  // ---- Selecting an edition ----
  var current = null, front = "car-a";
  var sweep = $("sweep"), bars = document.querySelector(".bars");
  function replay(el, cls) { el.classList.remove(cls); void el.offsetWidth; el.classList.add(cls); }

  // Specs count to their new value, so a paint change visibly changes the car's figures
  function tick(el, to, instant) {
    var m = /^([\d.]+)(.*)$/.exec(to), from = parseFloat(el.textContent);
    cancelAnimationFrame(el._t);
    if (instant || reduce || !m || isNaN(from)) { el.textContent = to; return; }
    var end = parseFloat(m[1]), dp = (m[1].split(".")[1] || "").length, t0 = performance.now(), dur = 650;
    (function step() {
      var k = Math.min(1, (performance.now() - t0) / dur), ease = 1 - Math.pow(1 - k, 3);
      el.textContent = (from + (end - from) * ease).toFixed(dp) + m[2];
      if (k < 1) el._t = requestAnimationFrame(step); else el.textContent = to;
    })();
  }

  function select(id, how) {    var e = byId(id) || EDITIONS[0];
    if (current === e) return;
    var first = !current;
    current = e;

    var show = $(front === "car-a" ? "car-b" : "car-a"), hide = $(front);
    if (first) { show = $("car-a"); hide = $("car-b"); }
    show.src = src(e); show.alt = "The NOVUS " + e.name + " in " + e.paint.toLowerCase().replace(/^\w+ /, "");
    show.removeAttribute("aria-hidden"); hide.alt = ""; hide.setAttribute("aria-hidden", "true");
    show.classList.remove("was-on"); show.classList.add("is-on"); if (show !== hide) { hide.classList.remove("is-on"); hide.classList.add("was-on"); }
    front = show.id;

    root.style.setProperty("--paint", e.hex);
    sweep.style.setProperty("--car", "url(" + src(e) + ")");
    if (!first && !reduce) { replay(sweep, "go"); replay(bars, "wave"); }

    $("now-name").textContent = e.name;
    tick($("now-power"), e.power, first);
    tick($("now-sprint"), e.sprint, first);
    tick($("now-range"), e.range, first);
    Array.prototype.forEach.call(document.querySelectorAll(".paint"), function (b) {
      var on = b.dataset.id === e.id; b.setAttribute("aria-checked", on); b.tabIndex = on ? 0 : -1;
    });
    Array.prototype.forEach.call(document.querySelectorAll("#rows tr"), function (r) { r.classList.toggle("on", r.dataset.id === e.id); });
    $("f-edition").value = e.id;
    if (how === "user") { try { history.replaceState(null, "", "?edition=" + e.id + location.hash); } catch (err) {} }
    if (tour.on) tour.restart();
  }

  // ---- Colour tour: cycles the paints like the banner until the visitor picks one ----
  var picker = document.querySelector(".picker");
  var tour = {
    on: false, timer: 0, left: TOUR_MS, started: 0, visible: true,
    start: function () { this.on = true; picker.classList.add("touring"); picker.style.setProperty("--tour", TOUR_MS + "ms"); this.restart(); this.label(); },
    stop: function () { this.on = false; clearTimeout(this.timer); picker.classList.remove("touring", "paused"); this.label(); },
    restart: function () { clearTimeout(this.timer); this.left = TOUR_MS; picker.classList.remove("paused"); this.run(); },
    run: function () {
      clearTimeout(this.timer);
      if (!this.on || !this.visible || document.hidden) { picker.classList.add("paused"); return; }
      picker.classList.remove("paused"); this.started = Date.now();
      var self = this;
      this.timer = setTimeout(function () { var i = EDITIONS.indexOf(current); select(EDITIONS[(i + 1) % EDITIONS.length].id, "tour"); }, this.left);
    },
    hold: function () { if (!this.on) return; clearTimeout(this.timer); this.left = Math.max(300, this.left - (Date.now() - this.started)); picker.classList.add("paused"); },
    label: function () { var b = $("autoplay"); b.textContent = this.on ? "Pause colour tour" : "Play colour tour"; b.setAttribute("aria-pressed", this.on ? "false" : "true"); }
  };
  $("autoplay").addEventListener("click", function () { tour.on ? tour.stop() : tour.start(); });
  if ("IntersectionObserver" in window) {
    new IntersectionObserver(function (en) { tour.visible = en[0].isIntersecting; tour.visible ? (tour.on && tour.run()) : tour.hold(); }, { threshold: .35 }).observe(document.querySelector(".hero"));
  }
  document.addEventListener("visibilitychange", function () { document.hidden ? tour.hold() : (tour.on && tour.run()); });

  // ---- Input ----
  document.addEventListener("click", function (ev) {
    var p = ev.target.closest(".paint");
    if (p) { tour.stop(); select(p.dataset.id, "user"); return; }
    var s = ev.target.closest("[data-show]");
    if (s) { tour.stop(); select(s.dataset.show, "user"); document.getElementById("top").scrollIntoView({ behavior: reduce ? "auto" : "smooth" }); }
  });
  $("paints").addEventListener("keydown", function (ev) {
    var k = ev.key, d = (k === "ArrowRight" || k === "ArrowDown") ? 1 : (k === "ArrowLeft" || k === "ArrowUp") ? -1 : 0;
    if (!d) return;
    ev.preventDefault(); tour.stop();
    var n = EDITIONS[(EDITIONS.indexOf(current) + d + EDITIONS.length) % EDITIONS.length];
    select(n.id, "user");
    document.querySelector('.paint[data-id="' + n.id + '"]').focus();
  });

  // ---- The showroom light leans toward the pointer ----
  var hero = document.querySelector(".hero");
  if (!reduce && matchMedia("(pointer: fine)").matches) {
    var tx = 0, ty = 0, x = 0, y = 0, raf = 0;
    hero.addEventListener("pointermove", function (ev) {
      var r = hero.getBoundingClientRect();
      tx = ((ev.clientX - r.left) / r.width - .5) * 16;
      ty = ((ev.clientY - r.top) / r.height - .5) * 12;
      if (!raf) raf = requestAnimationFrame(step);
    });
    hero.addEventListener("pointerleave", function () { tx = 0; ty = 0; if (!raf) raf = requestAnimationFrame(step); });
    function step() {
      x += (tx - x) * .08; y += (ty - y) * .08;
      root.style.setProperty("--px", x.toFixed(2) + "%"); root.style.setProperty("--tilt", (x * -.35).toFixed(2)); root.style.setProperty("--py", y.toFixed(2) + "%");
      raf = (Math.abs(tx - x) > .05 || Math.abs(ty - y) > .05) ? requestAnimationFrame(step) : 0;
    }
  }

  // ---- Nav turns solid once you leave the showroom ----
  var nav = document.querySelector(".nav");
  function onScroll() { nav.classList.toggle("solid", scrollY > 40); }
  addEventListener("scroll", onScroll, { passive: true }); onScroll();

  // ---- Start: requested edition, or the tour ----
  var asked = new URLSearchParams(location.search).get("edition");
  select(byId(asked) ? asked : "solar", "start");
  if (!byId(asked) && !reduce) tour.start(); else tour.label();

  // Lights on once the first car has loaded (or after a second, whichever is first)
  var lit = false;
  function lightsOn() {
    if (lit) return; lit = true;
    requestAnimationFrame(function () {
      root.classList.add("lit");
      if (!reduce) setTimeout(function () { replay(sweep, "go"); replay(bars, "wave"); }, 650);
    });
  }
  var firstCar = $("car-a");
  if (firstCar.complete) lightsOn(); else { firstCar.addEventListener("load", lightsOn); firstCar.addEventListener("error", lightsOn); }
  setTimeout(lightsOn, 1200);

  // ---- Table figures count up from zero as each row scrolls into view ----
  function countUp(el, delay) {
    var m = /^(\D*)([\d,.]+)(.*)$/.exec(el.dataset.to);
    if (!m) return;
    var raw = m[2].replace(/,/g, ""), end = parseFloat(raw), dp = (raw.split(".")[1] || "").length, comma = m[2].indexOf(",") > -1;
    var fmt = function (n) { var t = n.toFixed(dp); return m[1] + (comma ? Number(t).toLocaleString("en-US") : t) + m[3]; };
    el.textContent = fmt(0);
    setTimeout(function () {
      var t0 = performance.now(), dur = 1100;
      (function step() {
        var k = Math.min(1, (performance.now() - t0) / dur), ease = 1 - Math.pow(1 - k, 3);
        el.textContent = k < 1 ? fmt(end * ease) : el.dataset.to;
        if (k < 1) requestAnimationFrame(step);
      })();
    }, delay);
  }
  if (!reduce && "IntersectionObserver" in window) {
    var rowsSeen = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        rowsSeen.unobserve(en.target);
        Array.prototype.forEach.call(en.target.querySelectorAll(".fig"), function (f, i) { countUp(f, 150 + i * 90); });
      });
    }, { threshold: .6 });
    Array.prototype.forEach.call(document.querySelectorAll("#rows tr"), function (r) {
      Array.prototype.forEach.call(r.querySelectorAll(".fig"), function (f) { f.textContent = f.dataset.to.replace(/[\d,.]+/, function (n) { return (0).toFixed((n.split(".")[1] || "").length); }); });
      rowsSeen.observe(r);
    });
  }

  // ---- Test drive form: checks the fields; this static site has nowhere to send it yet ----
  $("form").addEventListener("submit", function (ev) {
    ev.preventDefault();
    var name = $("f-name"), email = $("f-email"), msg = $("form-msg"), ok = true;
    [name, email].forEach(function (f) {
      var bad = !f.value.trim() || (f.type === "email" && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.value.trim()));
      f.setAttribute("aria-invalid", bad); if (bad) ok = false;
    });
    msg.classList.toggle("err", !ok);
    if (!ok) { msg.textContent = !name.value.trim() ? "Enter your full name." : "Enter an email address like name@example.com."; (name.value.trim() ? email : name).focus(); return; }
    var e = byId($("f-edition").value);
    msg.textContent = "Request ready for the " + (e ? e.name : "GT-1") + ". This demo site doesn't send requests yet, so nothing has been submitted.";
    this.reset(); $("f-edition").value = current.id;
    [name, email].forEach(function (f) { f.removeAttribute("aria-invalid"); });
  });

  $("year").textContent = new Date().getFullYear();
})();
