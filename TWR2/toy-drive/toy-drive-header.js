(() => {
  const header = document.querySelector(".site-header");
  const toggle = header?.querySelector(".nav-toggle");
  const nav = header?.querySelector(".site-nav");
  if (!header || !toggle || !nav) return;

  const mobile = window.matchMedia("(max-width: 980px)");
  const setOpen = (open) => {
    header.classList.toggle("nav-open", open);
    toggle.setAttribute("aria-expanded", String(open));
  };

  toggle.addEventListener("click", () => setOpen(!header.classList.contains("nav-open")));
  nav.addEventListener("click", (event) => {
    if (event.target.closest("a")) setOpen(false);
  });
  header.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && header.classList.contains("nav-open")) {
      setOpen(false);
      toggle.focus();
    }
  });
  mobile.addEventListener("change", () => setOpen(false));

  const updateHeight = () => {
    document.documentElement.style.setProperty("--toy-drive-header-height", `${header.offsetHeight}px`);
  };
  updateHeight();
  if ("ResizeObserver" in window) new ResizeObserver(updateHeight).observe(header);
  else window.addEventListener("resize", updateHeight, { passive: true });
})();
