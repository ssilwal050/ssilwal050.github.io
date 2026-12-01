(() => {
  const menu = document.querySelector(".hpstr-menu");
  if (!menu) return;

  const trigger = menu.querySelector("summary");

  document.addEventListener("click", (event) => {
    if (menu.open && !menu.contains(event.target)) menu.open = false;
  });

  document.addEventListener("keydown", (event) => {
    if (event.key !== "Escape" || !menu.open || event.defaultPrevented) return;
    menu.open = false;
    trigger.focus();
  });
})();
