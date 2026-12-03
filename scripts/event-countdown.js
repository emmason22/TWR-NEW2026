(() => {
  document.querySelectorAll("[data-event-countdown]").forEach((countdown) => {
    const eventTime = Date.parse(countdown.dataset.eventDate);
    if (!Number.isFinite(eventTime)) return;

    const units = [
      ["days", 86400, Infinity],
      ["hours", 3600, 24],
      ["minutes", 60, 60],
      ["seconds", 1, 60],
    ].map(([name, divisor, cycle]) => ({
      element: countdown.querySelector(`[data-countdown-${name}]`),
      divisor,
      cycle,
    }));
    const status = countdown.querySelector("[data-countdown-status]");
    const motion = window.matchMedia?.("(prefers-reduced-motion: no-preference)");
    let timer;
    let initialized = false;

    function update() {
      const remaining = eventTime - Date.now();
      const seconds = Math.max(0, Math.floor(remaining / 1000));

      for (const { element, divisor, cycle } of units) {
        if (element) {
          const value = Math.floor(seconds / divisor) % cycle;
          const label = String(value).padStart(2, "0");
          if (element.textContent !== label) {
            element.textContent = label;
            if (initialized && motion?.matches) {
              element.animate?.(
                [{ opacity: 0.78, transform: "translateY(2px)" }, { opacity: 1, transform: "none" }],
                { duration: 160, easing: "ease-out" },
              );
            }
          }
        }
      }

      initialized = true;
      if (remaining <= 0) {
        if (status && countdown.dataset.countdownComplete) {
          status.textContent = countdown.dataset.countdownComplete;
        }
        if (timer !== undefined) window.clearInterval(timer);
      }
    }

    if (eventTime > Date.now()) timer = window.setInterval(update, 1000);
    update();
  });
})();
