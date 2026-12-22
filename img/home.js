// Keep one example in view. Native disclosures still work without scripts.
const topics = document.querySelectorAll(".choices details");
for (const topic of topics) {
  const summary = topic.querySelector("summary");
  summary.setAttribute("aria-disabled", String(topic.open));
  summary.addEventListener("click", (event) => {
    event.preventDefault();
    if (topic.open) return;
    for (const other of topics) {
      other.open = other === topic;
      other
        .querySelector("summary")
        .setAttribute("aria-disabled", String(other.open));
    }
    // On phones, collapsing a preceding example can move the tapped row offscreen.
    if (window.matchMedia("(max-width: 42rem)").matches) {
      const { top, bottom } = topic.getBoundingClientRect();
      if (top < 0 || bottom > window.innerHeight) {
        topic.scrollIntoView({ block: "start" });
      }
    }
  });
}
