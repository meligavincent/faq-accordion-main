const accordion = document.querySelector("[data-accordion]");

if (accordion) {
  const items = Array.from(accordion.querySelectorAll(".faq-item"));
  const summaryByItem = new Map();
  const summaries = [];

  items.forEach((item) => {
    const summary = item.querySelector(".faq-trigger");

    if (summary) {
      summaryByItem.set(item, summary);
      summary.setAttribute("aria-expanded", String(item.open));
      summaries.push(summary);
    }

    item.addEventListener("toggle", () => {
      summary?.setAttribute("aria-expanded", String(item.open));

      if (!item.open) return;

      items.forEach((otherItem) => {
        if (otherItem !== item) {
          otherItem.open = false;
          summaryByItem.get(otherItem)?.setAttribute("aria-expanded", "false");
        }
      });
    });
  });

  summaries.forEach((summary, index) => {
    summary.addEventListener("keydown", (event) => {
      const lastIndex = summaries.length - 1;

      const keyActions = {
        ArrowDown: () => (index === lastIndex ? 0 : index + 1),
        ArrowUp: () => (index === 0 ? lastIndex : index - 1),
        Home: () => 0,
        End: () => lastIndex,
      };

      const getNextIndex = keyActions[event.key];

      if (!getNextIndex) return;

      event.preventDefault();
      summaries[getNextIndex()].focus();
    });
  });
}
