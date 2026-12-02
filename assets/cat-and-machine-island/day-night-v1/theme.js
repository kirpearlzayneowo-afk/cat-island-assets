/* Load in <head>, before the stylesheet, to restore a saved choice early. */
(function () {
  "use strict";
  var KEY = "cat-machine-island.theme.v1";
  var root = document.documentElement;
  var media = null;
  var valid = function (value) { return value === "system" || value === "light" || value === "dark"; };
  var preference = "system";
  try {
    var saved = window.localStorage.getItem(KEY);
    if (valid(saved)) preference = saved;
  } catch (_) { /* A blocked storage getter is safe too. */ }
  try {
    if (typeof window.matchMedia === "function") media = window.matchMedia("(prefers-color-scheme: dark)");
  } catch (_) { /* CSS media queries continue to provide the default. */ }

  function getState() {
    return {
      preference: preference,
      resolved: preference === "system" ? (media ? (media.matches ? "dark" : "light") : null) : preference
    };
  }
  function updateControls() {
    var state = getState();
    var controls = document.querySelectorAll("[data-island-theme-choice]");
    for (var i = 0; i < controls.length; i++) {
      controls[i].setAttribute("aria-pressed", String(controls[i].getAttribute("data-island-theme-choice") === preference));
    }
    var modeLabel = state.resolved === "dark" ? "夜晚" : state.resolved === "light" ? "白天" : "由 CSS 跟随系统";
    var statuses = document.querySelectorAll("[data-island-theme-status]");
    for (var j = 0; j < statuses.length; j++) {
      statuses[j].textContent = modeLabel + (preference === "system" ? " · 跟随系统" : " · 手动选择");
    }
  }
  function apply() {
    if (preference === "system") root.removeAttribute("data-island-theme");
    else root.setAttribute("data-island-theme", preference);
    root.setAttribute("data-island-preference", preference);
    var state = getState();
    if (state.resolved) root.setAttribute("data-island-resolved", state.resolved);
    else root.removeAttribute("data-island-resolved");
    updateControls();
    if (typeof window.CustomEvent === "function") {
      document.dispatchEvent(new window.CustomEvent("island-theme-change", { detail: state }));
    }
  }
  function setPreference(next) {
    if (!valid(next)) return false;
    preference = next;
    try {
      if (next === "system") window.localStorage.removeItem(KEY);
      else window.localStorage.setItem(KEY, next);
    } catch (_) { /* Keep this tab's choice when persistence is unavailable. */ }
    apply();
    return true;
  }
  window.IslandTheme = { getState: getState, setPreference: setPreference };
  apply();
  if (media) {
    var onSystemChange = function () { if (preference === "system") apply(); };
    if (typeof media.addEventListener === "function") media.addEventListener("change", onSystemChange);
    else if (typeof media.addListener === "function") media.addListener(onSystemChange);
  }
  document.addEventListener("click", function (event) {
    var target = event.target && event.target.closest ? event.target.closest("[data-island-theme-choice]") : null;
    if (target) setPreference(target.getAttribute("data-island-theme-choice"));
  });
  window.addEventListener("storage", function (event) {
    if (event.key !== KEY && event.key !== null) return;
    preference = valid(event.newValue) ? event.newValue : "system";
    apply();
  });
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", updateControls, { once: true });
  else updateControls();
})();
