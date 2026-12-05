(function () {
  var button = document.getElementById("btn-menu");
  var menu = document.getElementById("menu-principal");
  if (!button || !menu) return;

  var label = button.querySelector(".nav-toggle-label");

  function wide() {
    return window.matchMedia("(min-width: 768px)").matches;
  }

  function setOpen(open) {
    menu.classList.toggle("is-open", open);
    button.setAttribute("aria-expanded", open ? "true" : "false");
    if (label) label.textContent = open ? "Cerrar" : "Menú";
  }

  function closeAndReturn() {
    if (button.getAttribute("aria-expanded") !== "true") return;
    setOpen(false);
    button.focus();
  }

  button.addEventListener("click", function () {
    var open = button.getAttribute("aria-expanded") === "true";
    setOpen(!open);
    if (!open) {
      var first = menu.querySelector("a");
      if (first) first.focus();
    }
  });

  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape") closeAndReturn();
    if (event.key !== "Tab" || wide() || button.getAttribute("aria-expanded") !== "true") return;
    var items = [button].concat(Array.prototype.slice.call(menu.querySelectorAll("a")));
    var first = items[0];
    var last = items[items.length - 1];
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  });

  document.addEventListener("click", function (event) {
    if (wide() || button.getAttribute("aria-expanded") !== "true") return;
    if (!menu.contains(event.target) && !button.contains(event.target)) setOpen(false);
  });

  menu.addEventListener("click", function (event) {
    var link = event.target.closest("a");
    if (!link) return;
    var href = link.getAttribute("href") || "";
    if (href.charAt(0) === "#") setOpen(false);
  });

  window.addEventListener("resize", function () {
    if (wide()) setOpen(false);
  });
})();
