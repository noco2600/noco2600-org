// Seasonal effects loader. Settings come from `effects` in _data/site.js,
// which the default layout exposes as window.SITE_EFFECTS.
// Each effect lives in assets/effects/<name>.js + <name>.css and is only
// downloaded when it is active. While any effect is active, an "Effects"
// on/off switch (styles in effects.css) is shown in the top right; a visitor's
// choice is remembered in localStorage.
//
// Contract for an effect script:
//   - give its top-level element(s) the class "site-effect" (hidden when off)
//   - drive animation with window.siteEffects.loop(fn) instead of
//     requestAnimationFrame, so it pauses while effects are switched off.
(function () {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  var config = window.SITE_EFFECTS || {};
  var STORAGE_KEY = "site-effects";
  var root = document.documentElement;

  // ── Which effects are active ───────────────────────────────────────────────

  function pad(n) {
    return (n < 10 ? "0" : "") + n;
  }

  // "MM-DD" strings compare correctly as text. A window whose `from` is after
  // its `to` (e.g. 12-31 → 01-01) wraps around the new year.
  function inWindow(from, to) {
    var d = new Date();
    var today = pad(d.getMonth() + 1) + "-" + pad(d.getDate());
    return from <= to
      ? today >= from && today <= to
      : today >= from || today <= to;
  }

  function isActive(opts) {
    if (!opts || opts.enabled === false) return false;
    if (opts.enabled === true) return true;
    return inWindow(opts.from, opts.to); // "auto"
  }

  var active = [];
  // Local testing: ?effect=<name> shows that effect regardless of date or
  // flags (e.g. ?effect=newyear, or several: ?effect=snow,lights);
  // ?effect=none shows no effects at all.
  var preview = new URLSearchParams(location.search).get("effect");
  if (preview) {
    preview.split(",").forEach(function (name) {
      if (name !== "none" && /^[a-z0-9-]+$/.test(name)) active.push(name);
    });
  } else {
    for (var name in config) {
      if (isActive(config[name])) active.push(name);
    }
  }
  if (!active.length) return;

  // ── On/off state ────────────────────────────────────────────────────────────

  function readPref() {
    try {
      return localStorage.getItem(STORAGE_KEY) !== "off";
    } catch (e) {
      return true; // storage blocked: default to on
    }
  }

  var on = readPref();
  var loops = [];
  var loaded = false;
  var frame = null;

  function runFrame(now) {
    frame = null;
    if (!on) return;
    for (var i = 0; i < loops.length; i++) loops[i](now);
    frame = requestAnimationFrame(runFrame);
  }

  function start() {
    if (on && loops.length && frame === null) frame = requestAnimationFrame(runFrame);
  }

  window.siteEffects = {
    loop: function (fn) {
      loops.push(fn);
      start();
    },
    isOn: function () {
      return on;
    },
  };

  function loadAll() {
    if (loaded) return;
    loaded = true;
    active.forEach(function (name) {
      var css = document.createElement("link");
      css.rel = "stylesheet";
      css.href = "/assets/effects/" + name + ".css";
      document.head.appendChild(css);

      var js = document.createElement("script");
      js.src = "/assets/effects/" + name + ".js";
      document.body.appendChild(js);
    });
  }

  // ── The switch ──────────────────────────────────────────────────────────────

  var box = document.createElement("div");
  box.className = "fx-switch";
  box.hidden = true; // shown once effects.css has loaded, to avoid a flash
  box.innerHTML =
    '<span class="fx-switch__label" id="fx-switch-label">Effects</span>' +
    '<button type="button" class="fx-switch__rocker" role="switch" aria-labelledby="fx-switch-label">' +
    '<span class="fx-switch__mark fx-switch__mark--on" aria-hidden="true">I</span>' +
    '<span class="fx-switch__mark fx-switch__mark--off" aria-hidden="true">O</span>' +
    "</button>";
  var rocker = box.querySelector("button");

  function render() {
    root.classList.toggle("effects-off", !on);
    rocker.setAttribute("aria-checked", on ? "true" : "false");
  }

  rocker.addEventListener("click", function () {
    on = !on;
    try {
      localStorage.setItem(STORAGE_KEY, on ? "on" : "off");
    } catch (e) {}
    render();
    if (on) {
      loadAll(); // first time on, if the visitor had them off at page load
      start();
    }
  });

  var switchCss = document.createElement("link");
  switchCss.rel = "stylesheet";
  switchCss.href = "/assets/effects/effects.css";
  switchCss.onload = function () {
    box.hidden = false;
  };
  document.head.appendChild(switchCss);
  document.body.appendChild(box);

  render();
  if (on) loadAll();
})();
