// Telescope cards: click, Enter or Space flips the card. Links on the back work normally.
document.querySelectorAll("#telescopes .inst").forEach(card => {
  const toggle = () => {
    const on = card.classList.toggle("flipped");
    card.setAttribute("aria-pressed", String(on));
  };
  card.addEventListener("click", e => { if (!e.target.closest("a")) toggle(); });
  card.addEventListener("keydown", e => {
    if ((e.key === "Enter" || e.key === " ") && e.target === card) { e.preventDefault(); toggle(); }
  });
});
