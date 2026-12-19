// NOVUS lineup: edition picker, edition cards and the inquiry form.
// Link to a specific edition with ?edition=solar (or #solar), e.g. from the banner's button.
(function () {
  var EDITIONS = [
    { id: "solar", name: "GT-1 Solar", colour: "Solar Gold", hex: "#e2a622", rgb: "226, 166, 34", img: "car-gold",
      tag: "Warm gold, built for long, fast days.", power: "620 hp", sprint: "3.1 s", range: "540 km", price: "$148,000" },
    { id: "ember", name: "GT-1 Ember", colour: "Ember Orange", hex: "#f47c28", rgb: "244, 124, 40", img: "car-orange",
      tag: "Sharper throttle and a sportier exhaust note.", power: "640 hp", sprint: "3.0 s", range: "520 km", price: "$152,000" },
    { id: "lunar", name: "GT-1 Lunar", colour: "Lunar Silver", hex: "#9fb4b8", rgb: "170, 196, 200", img: "car-silver",
      tag: "The grand tourer: softest ride, longest range.", power: "580 hp", sprint: "3.4 s", range: "600 km", price: "$139,000" },
    { id: "neon", name: "GT-1 Neon", colour: "Neon Pink", hex: "#e83896", rgb: "232, 56, 150", img: "car-pink",
      tag: "Loud colour, lighter wheels, quicker turn-in.", power: "660 hp", sprint: "2.9 s", range: "500 km", price: "$158,000" },
    { id: "pulse", name: "GT-1 Pulse", colour: "Pulse Blue", hex: "#3e86fa", rgb: "62, 134, 250", img: "car-blue",
      tag: "The flagship. Every performance option, as standard.", power: "700 hp", sprint: "2.7 s", range: "480 km", price: "$169,000" }
  ];
  var $ = function (id) { return document.getElementById(id); };
  var esc = function (s) { return String(s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); };
  var current = null, front = "a";

  // Swatches
  $("swatches").innerHTML = EDITIONS.map(function (e) {
    return '<button class="swatch" role="radio" aria-checked="false" data-id="' + e.id + '" style="--c:' + e.hex + '" aria-label="' + esc(e.colour) + '" title="' + esc(e.colour) + '"></button>';
  }).join("");

  // Edition cards
  $("cards").innerHTML = EDITIONS.map(function (e) {
    return '<article class="card" data-id="' + e.id + '" style="--c:' + e.rgb + '">' +
      '<div class="pic"><img src="assets/' + e.img + '.webp" alt="' + esc(e.name) + ' in ' + esc(e.colour) + '" loading="lazy" width="1340" height="685"></div>' +
      '<h3>' + esc(e.name) + '</h3><p>' + esc(e.tag) + '</p>' +
      '<dl class="meta"><div><dt>Power</dt><dd>' + e.power + '</dd></div><div><dt>0–100</dt><dd>' + e.sprint + '</dd></div><div><dt>From</dt><dd>' + e.price + '</dd></div></dl>' +
      '<button type="button" data-pick="' + e.id + '">View this edition →</button></article>';
  }).join("");

  // Form edition list
  $("f-edition").innerHTML = EDITIONS.map(function (e) { return '<option value="' + e.id + '">' + esc(e.name + " · " + e.colour) + "</option>"; }).join("") +
    '<option value="undecided">Not sure yet</option>';

  // Preload the other cars so switching is instant
  EDITIONS.forEach(function (e) { var i = new Image(); i.src = "assets/" + e.img + ".webp"; });

  function select(id, opts) {
    var e = EDITIONS.filter(function (x) { return x.id === id; })[0] || EDITIONS[0];
    if (current && current.id === e.id) return;
    current = e;
    var show = $(front === "a" ? "car-b" : "car-a"), hide = $(front === "a" ? "car-a" : "car-b");
    show.src = "assets/" + e.img + ".webp";
    show.alt = "NOVUS " + e.name + " in " + e.colour; show.removeAttribute("aria-hidden");
    hide.alt = ""; hide.setAttribute("aria-hidden", "true");
    show.classList.add("show"); hide.classList.remove("show");
    front = front === "a" ? "b" : "a";
    document.documentElement.style.setProperty("--glow", e.rgb);
    $("ed-name").textContent = e.name;
    $("ed-tag").textContent = e.tag;
    $("specs").innerHTML = [["Power", e.power], ["0–100 km/h", e.sprint], ["Range", e.range], ["From", e.price]]
      .map(function (s) { return "<div><dt>" + s[0] + "</dt><dd>" + s[1] + "</dd></div>"; }).join("");
    Array.prototype.forEach.call(document.querySelectorAll(".swatch"), function (b) { b.setAttribute("aria-checked", b.dataset.id === e.id ? "true" : "false"); b.tabIndex = b.dataset.id === e.id ? 0 : -1; });
    Array.prototype.forEach.call(document.querySelectorAll(".card"), function (c) { c.classList.toggle("on", c.dataset.id === e.id); });
    $("f-edition").value = e.id;
    if (!opts || !opts.keepUrl) { try { history.replaceState(null, "", "?edition=" + e.id + location.hash); } catch (err) {} }
  }

  document.addEventListener("click", function (ev) {
    var sw = ev.target.closest(".swatch");
    if (sw) { select(sw.dataset.id); return; }
    var pk = ev.target.closest("[data-pick]");
    if (pk) { select(pk.dataset.pick); $("lineup").scrollIntoView({ behavior: "smooth" }); }
  });
  // Arrow keys move between swatches (radio group behaviour)
  $("swatches").addEventListener("keydown", function (ev) {
    if (["ArrowRight", "ArrowDown", "ArrowLeft", "ArrowUp"].indexOf(ev.key) < 0) return;
    ev.preventDefault();
    var i = EDITIONS.indexOf(current), d = ev.key === "ArrowRight" || ev.key === "ArrowDown" ? 1 : -1;
    var n = EDITIONS[(i + d + EDITIONS.length) % EDITIONS.length];
    select(n.id);
    document.querySelector('.swatch[data-id="' + n.id + '"]').focus();
  });

  // Start on the edition named in the link, if any
  var params = new URLSearchParams(location.search);
  var start = params.get("edition") || location.hash.replace("#", "");
  select(EDITIONS.some(function (e) { return e.id === start; }) ? start : "solar", { keepUrl: !params.get("edition") });

  // Inquiry form: checks the fields; this static site has nowhere to send it yet
  $("form").addEventListener("submit", function (ev) {
    ev.preventDefault();
    var name = $("f-name"), email = $("f-email"), msg = $("form-msg"), ok = true;
    [name, email].forEach(function (f) { var bad = !f.value.trim() || (f.type === "email" && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.value)); f.setAttribute("aria-invalid", bad); if (bad) ok = false; });
    msg.classList.toggle("err", !ok);
    if (!ok) { msg.textContent = "Please add your name and a valid email address."; (name.value.trim() ? email : name).focus(); return; }
    var ed = EDITIONS.filter(function (x) { return x.id === $("f-edition").value; })[0];
    msg.textContent = "Thanks, " + name.value.trim().split(" ")[0] + ". Your inquiry" + (ed ? " about the " + ed.name : "") + " is ready. (This preview site doesn't send it anywhere yet.)";
    this.reset(); $("f-edition").value = current.id;
  });

  $("year").textContent = new Date().getFullYear();
})();
