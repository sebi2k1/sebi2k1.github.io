(function () {
  "use strict";

  // The inline script in index.html sets this class on a first visit.
  var root = document.documentElement;
  if (!root.classList.contains("booting")) return;

  var bootEl = document.getElementById("boot");
  var text = [
    "BOOTING HAAS.ONE TERMINAL...",
    "LOADING PROFILE.......... OK",
    "LOADING PROJECTS......... OK",
    "WELCOME."
  ].join("\n");
  var DURATION = 1000;
  var start = Date.now();
  var timer = setInterval(type, 20);

  function finish() {
    clearInterval(timer);
    root.classList.remove("booting");
    window.removeEventListener("keydown", finish);
    window.removeEventListener("click", finish);
    try {
      localStorage.setItem("booted", "1");
    } catch (e) { /* storage blocked */ }
  }

  function type() {
    var elapsed = Date.now() - start;
    bootEl.textContent = text.slice(0, Math.ceil(text.length * elapsed / DURATION));
    if (elapsed > DURATION + 250) finish();
  }

  window.addEventListener("keydown", finish);
  window.addEventListener("click", finish);
})();
