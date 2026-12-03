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
    let timer;

    function update() {
      const remaining = eventTime - Date.now();
      const seconds = Math.max(0, Math.floor(remaining / 1000));

      for (const { element, divisor, cycle } of units) {
        if (element) {
          const value = Math.floor(seconds / divisor) % cycle;
          element.textContent = String(value).padStart(2, "0");
        }
      }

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
