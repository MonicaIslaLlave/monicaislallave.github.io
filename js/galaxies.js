// Scholarships as two colliding galaxies. Texts are read from the list in education.html.
(() => {
  const list = document.querySelector("#education .scholarships");
  if (!list) return;
  const items = [...list.querySelectorAll("li")];
  if (items.length !== 2) return; // with any other number, keep the plain list

  const box = document.createElement("div");
  box.className = "merger";
  box.innerHTML = `<canvas aria-hidden="true"></canvas><div class="merger-picks"></div><div class="merger-card" aria-live="polite" hidden></div>`;
  list.before(box);
  list.hidden = true;

  const canvas = box.querySelector("canvas");
  const card = box.querySelector(".merger-card");
  const ctx = canvas.getContext("2d");
  let selected = null;

  const picks = items.map((li, i) => {
    const b = document.createElement("button");
    b.type = "button";
    b.className = "btn";
    b.textContent = li.querySelector("strong").textContent.trim();
    b.setAttribute("aria-pressed", "false");
    b.addEventListener("click", () => select(i));
    box.querySelector(".merger-picks").appendChild(b);
    return b;
  });

  function select(i) {
    selected = selected === i ? null : i;
    picks.forEach((b, n) => b.setAttribute("aria-pressed", n === selected));
    card.hidden = selected === null;
    if (selected !== null) card.innerHTML = items[selected].innerHTML;
    if (still) draw(0);
  }

  // Two spiral galaxies, each made of stars along two arms
  const galaxies = [["170,205,255", 1], ["255,214,178", -1]].map(([color, spin]) => ({
    color, spin,
    stars: Array.from({ length: 650 }, (_, k) => {
      const r = Math.pow(Math.random(), 0.8);
      return {
        r: 4 + r * 68,
        a: (k % 2) * Math.PI + r * 4.2 + (Math.random() - 0.5) * 0.8,
        size: Math.random() < 0.05 ? 1.8 : 1,
        light: 0.35 + Math.random() * 0.6
      };
    })
  }));
  const background = Array.from({ length: 70 }, () => [Math.random(), Math.random()]);
  const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let centres = [];

  function draw(time) {
    const w = canvas.clientWidth, h = canvas.clientHeight, dpr = window.devicePixelRatio || 1;
    if (canvas.width !== Math.round(w * dpr) || canvas.height !== Math.round(h * dpr)) { canvas.width = Math.round(w * dpr); canvas.height = Math.round(h * dpr); }
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, w, h);
    ctx.fillStyle = "rgba(196,220,255,0.35)";
    background.forEach(([x, y]) => ctx.fillRect(x * w, y * h, 1, 1));

    // The galaxies approach, pass through each other and separate again
    const t = still ? 1.9 : time * 0.00045;
    const gap = Math.cos(t) * Math.min(150, w * 0.27);
    const closeness = Math.pow(1 - Math.abs(Math.cos(t)), 2);
    centres = [[w / 2 - gap, h / 2 - Math.sin(t) * 22], [w / 2 + gap, h / 2 + Math.sin(t) * 22]];

    ctx.globalCompositeOperation = "lighter";
    galaxies.forEach((g, i) => {
      const [cx, cy] = centres[i], [ox, oy] = centres[1 - i];
      const boost = selected === i ? 1.35 : selected === null ? 1 : 0.55;
      g.stars.forEach(s => {
        const a = s.a * g.spin + (still ? 0 : time * 0.0004 * g.spin);
        const x = Math.cos(a) * s.r, y = Math.sin(a) * s.r * 0.5;
        const tilt = i ? -0.5 : 0.35;
        let px = cx + x * Math.cos(tilt) - y * Math.sin(tilt);
        let py = cy + x * Math.sin(tilt) + y * Math.cos(tilt);
        // Tidal pull: outer stars are dragged towards the companion
        const pull = closeness * Math.pow(s.r / 72, 2) * 0.75 * Math.max(0, Math.sin(a * 0.5 + i * 2));
        px += (ox - px) * pull;
        py += (oy - py) * pull + (s.r - 36) * closeness * 0.3 * Math.sin(a);
        ctx.fillStyle = `rgba(${g.color},${Math.min(1, s.light * boost)})`;
        ctx.fillRect(px, py, s.size, s.size);
      });
      const core = ctx.createRadialGradient(cx, cy, 0, cx, cy, 24 * boost);
      core.addColorStop(0, "rgba(255,255,255,0.95)");
      core.addColorStop(0.3, `rgba(${g.color},0.45)`);
      core.addColorStop(1, `rgba(${g.color},0)`);
      ctx.fillStyle = core;
      ctx.fillRect(cx - 40, cy - 40, 80, 80);
    });
    ctx.globalCompositeOperation = "source-over";
    if (!still) requestAnimationFrame(draw);
  }

  // Clicking near a galaxy core selects its scholarship
  canvas.addEventListener("click", e => {
    const d = centres.map(([x, y]) => Math.hypot(e.offsetX - x, e.offsetY - y));
    const i = d[0] < d[1] ? 0 : 1;
    if (d[i] < 80) select(i);
  });
  canvas.style.cursor = "pointer";
  if (still) window.addEventListener("resize", () => draw(0));
  requestAnimationFrame(draw);
})();
