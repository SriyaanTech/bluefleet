/* ENQUIRY FORMS
   Paste a form-service address (for example from Formspree or Web3Forms) between
   the quotes to receive enquiries directly. Left empty, the form opens the
   visitor's email app with the enquiry already written. */
var FORM_ENDPOINT = "";
var ENQUIRY_EMAIL = "info@bluefleetinstitute.com";

(function () {
  var d = document, $ = function (s, c) { return Array.prototype.slice.call((c || d).querySelectorAll(s)); };

  // Lets the site work when index.html is opened straight from a folder
  if (location.protocol === "file:") d.addEventListener("click", function (e) {
    var a = e.target.closest && e.target.closest("a[href]"); if (!a) return;
    var u = new URL(a.href);
    if (u.protocol === "file:" && /\/$/.test(u.pathname)) { u.pathname += "index.html"; a.href = u.href; }
  }, true);

  var b = d.querySelector(".burger"), n = d.querySelector(".nav");
  if (b) b.addEventListener("click", function () { var o = n.classList.toggle("open"); b.setAttribute("aria-expanded", o); });

  var norm = function (s) { return s.toLowerCase().replace(/fire ?fighting/g, "firefighting").replace(/[^a-z0-9]+/g, " ").trim(); };
  var match = function (text, q) { return norm(q).split(" ").every(function (w) { return text.indexOf(w) > -1; }); };

  // Course finder on the home page
  var f = d.querySelector(".find");
  if (f && window.COURSES) {
    var i = f.querySelector("input"), ul = f.querySelector("ul");
    var close = function () { ul.hidden = true; };
    i.addEventListener("input", function () {
      ul.innerHTML = ""; if (norm(i.value).length < 2) return close();
      var hits = COURSES.filter(function (c) { return match(norm(c[0] + " " + c[2]), i.value); }).slice(0, 6);
      hits.forEach(function (c) { var li = d.createElement("li"), a = d.createElement("a"); a.href = "courses/" + c[1] + "/"; a.textContent = c[0]; li.appendChild(a); ul.appendChild(li); });
      ul.hidden = !hits.length;
    });
    f.addEventListener("keydown", function (e) { if (e.key === "Escape") close(); });
    d.addEventListener("click", function (e) { if (!f.contains(e.target)) close(); });
    if (location.protocol === "file:") f.querySelector("form").action = "courses/index.html";
  }

  // Course list: search and department filter
  var list = d.querySelector("[data-list]");
  if (list) {
    var q = d.getElementById("q"), chips = $(".chips button"), dep = "", none = d.querySelector(".none"), count = d.querySelector("[data-count]");
    var cards = $(".card", list).map(function (c) { return [c, norm(c.dataset.t)]; });
    var draw = function () {
      var t = 0;
      cards.forEach(function (c) { var ok = match(c[1], q.value) && (!dep || c[0].dataset.d === dep); c[0].hidden = !ok; if (ok) t++; });
      $(".group", list).forEach(function (g) { g.hidden = !g.querySelector(".card:not([hidden])"); });
      chips.forEach(function (c) { c.setAttribute("aria-pressed", c.value === dep); });
      none.hidden = t > 0; count.textContent = t + (t === 1 ? " course" : " courses");
    };
    var fromHash = function () { var h = location.hash.slice(1); dep = chips.some(function (c) { return c.value === h; }) ? h : ""; draw(); };
    q.value = new URLSearchParams(location.search).get("q") || "";
    q.addEventListener("input", draw);
    chips.forEach(function (c) { c.addEventListener("click", function () { dep = c.value; history.replaceState(null, "", dep ? "#" + dep : location.pathname); draw(); }); });
    addEventListener("hashchange", fromHash); fromHash();
  }

  $("form[data-enquiry]").forEach(function (fm) {
    fm.addEventListener("submit", function (e) {
      e.preventDefault();
      var note = fm.querySelector(".note"), data = new FormData(fm), course = data.get("Course") || "General enquiry";
      if (FORM_ENDPOINT) {
        note.textContent = "Sending…";
        fetch(FORM_ENDPOINT, { method: "POST", body: data, headers: { Accept: "application/json" } }).then(function (r) {
          if (!r.ok) throw 0; fm.reset(); note.textContent = "Enquiry sent. We will contact you soon.";
        }).catch(function () { note.textContent = "The enquiry was not sent. Please call us or email " + ENQUIRY_EMAIL + "."; });
        return;
      }
      var lines = []; data.forEach(function (v, k) { if (v) lines.push(k + ": " + v); });
      location.href = "mailto:" + ENQUIRY_EMAIL + "?subject=" + encodeURIComponent("Course enquiry: " + course) + "&body=" + encodeURIComponent(lines.join("\n"));
      note.textContent = "Your email app should open with the enquiry ready to send. If it does not, email " + ENQUIRY_EMAIL + ".";
    });
  });
})();
