// Seasonal effects loader. Settings come from `effects` in _data/site.js,
// which the default layout exposes as window.SITE_EFFECTS.
// Each effect lives in assets/effects/<name>.js + <name>.css and is only
// downloaded when it is active.
(function () {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  var config = window.SITE_EFFECTS || {};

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

  function load(name) {
    var css = document.createElement("link");
    css.rel = "stylesheet";
    css.href = "/assets/effects/" + name + ".css";
    document.head.appendChild(css);

    var js = document.createElement("script");
    js.src = "/assets/effects/" + name + ".js";
    document.body.appendChild(js);
  }

  // Local testing: ?effect=<name> shows that effect regardless of date or
  // flags (e.g. ?effect=newyear); ?effect=none shows no effects at all.
  var preview = new URLSearchParams(location.search).get("effect");
  if (preview) {
    if (preview !== "none" && /^[a-z0-9-]+$/.test(preview)) load(preview);
    return;
  }

  for (var name in config) {
    if (isActive(config[name])) load(name);
  }
})();
