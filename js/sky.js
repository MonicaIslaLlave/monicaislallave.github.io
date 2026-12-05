// Interactive Cassiopeia chart for education.html.
// Texts are read from the timeline in the same page, so edit them only in the HTML.
(() => {
  const sky = document.querySelector(".sky");
  if (!sky) return;
  const svg = sky.querySelector("svg");
  const range = sky.querySelector(".sky-range");
  const card = sky.querySelector(".sky-card");
  // The chart goes from oldest to newest, by the first year of each stage.
  const year = el => +el.querySelector(".when").textContent.match(/\d{4}/)[0];
  const stages = [...document.querySelectorAll("#education .edu")].sort((a, b) => year(a) - year(b));
  const add = (tag, attrs, parent = svg, text) => {
    const el = document.createElementNS("http://www.w3.org/2000/svg", tag);
    Object.entries(attrs).forEach(([k, v]) => el.setAttribute(k, v));
    if (text) el.textContent = text;
    parent.appendChild(el);
    return el;
  };

  // The five main stars of Cassiopeia, oldest stage first: name, right ascension and declination (degrees)
  const stars = [
    ["ε Segin", 28.60, 63.67],
    ["δ Ruchbah", 21.45, 60.24],
    ["γ Cas", 14.18, 60.72],
    ["α Schedar", 10.13, 56.54],
    ["β Caph", 2.29, 59.15]
  ];
  // As seen in the sky: right ascension grows to the left
  const points = stars.map(([, ra, dec]) => [Math.round(450 - (ra - 15.4) * 26), Math.round(240 - (dec - 60.1) * 48)]);

  // Background stars at fixed pseudo-random positions
  for (let i = 0; i < 110; i++) {
    add("circle", { cx: (i * 347) % 900, cy: (i * 193 + i * i * 7) % 480, r: i % 9 ? 0.8 : 1.6, class: "dust" });
  }

  const segments = points.slice(1).map((p, i) =>
    add("path", { d: `M${points[i]} L${p}`, class: "link", pathLength: 1 }));

  const nodes = [];
  points.forEach(([x, y], i) => {
    const title = stages[i].querySelector("h3").textContent;
    const g = add("g", { class: "node", tabindex: 0, role: "button", "aria-label": `${title}, ${stars[i][0]}` });
    add("circle", { cx: x, cy: y, r: 30, class: "hit" }, g);
    add("circle", { cx: x, cy: y, r: 16, class: "halo" }, g);
    add("path", { d: `M${x},${y - 17}Q${x},${y} ${x + 17},${y}Q${x},${y} ${x},${y + 17}Q${x},${y} ${x - 17},${y}Q${x},${y} ${x},${y - 17}Z`, class: "core" }, g);
    add("text", { x, y: y - 34, class: "axis mid star-name" }, g, stars[i][0]);
    add("text", { x, y: y + 40, class: "label" }, g, title);
    add("text", { x, y: y + 60, class: "axis mid when-label" }, g, stages[i].querySelector(".when").textContent);
    g.addEventListener("click", () => select(i));
    g.addEventListener("keydown", e => {
      if (e.key === "Enter" || e.key === " ") { e.preventDefault(); select(i); }
    });
    nodes.push(g);
  });

  function select(n) {
    range.value = n;
    nodes.forEach((g, i) => g.classList.toggle("active", i === n));
    segments.forEach((s, i) => s.classList.toggle("on", i < n));
    card.innerHTML = stages[n].innerHTML;
  }
  range.addEventListener("input", () => select(+range.value));
  select(0);
})();
