// Floating glass gems (Free Fire-style diamonds) scattered across the page
(() => {
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const mobile = innerWidth < 768;
  const COUNT = mobile ? 10 : 20;           // number of gems
  const MIN = mobile ? 22 : 28;             // smallest size (px)
  const MAX = mobile ? 50 : 76;             // biggest size (px)

  // Translucent facet colors: [table, crownL, crownR, pavL, pavC, pavR]
  const PALETTES = [
    ["200,248,255,.7", "110,210,255,.5", "50,160,255,.5", "30,120,240,.55", "130,220,255,.55", "20,85,215,.6"],
    ["235,252,255,.75", "170,230,255,.5", "110,190,255,.5", "70,160,250,.5", "180,235,255,.55", "50,120,235,.55"],
    ["150,225,255,.6", "70,170,255,.5", "30,120,240,.5", "15,80,200,.6", "90,190,255,.55", "10,55,170,.65"],
  ];
  const gemSVG = (c) => `<svg viewBox="0 0 100 100" aria-hidden="true" focusable="false">
    <polygon points="25,15 75,15 65,38 35,38" fill="rgba(${c[0]})"/>
    <polygon points="25,15 35,38 2,38" fill="rgba(${c[1]})"/>
    <polygon points="75,15 98,38 65,38" fill="rgba(${c[2]})"/>
    <polygon points="2,38 35,38 50,95" fill="rgba(${c[3]})"/>
    <polygon points="35,38 65,38 50,95" fill="rgba(${c[4]})"/>
    <polygon points="65,38 98,38 50,95" fill="rgba(${c[5]})"/>
    <path d="M2 38H98M35 38L25 15M65 38L75 15M35 38L50 95M65 38L50 95" stroke="rgba(255,255,255,.45)" stroke-width="1" fill="none"/>
    <polygon points="25,15 75,15 98,38 50,95 2,38" fill="none" stroke="rgba(255,255,255,.75)" stroke-width="1.6" stroke-linejoin="round"/>
    <ellipse cx="40" cy="26" rx="9" ry="3.2" fill="rgba(255,255,255,.55)" transform="rotate(-12 40 26)"/>
  </svg>`;

  const rnd = (a, b) => a + Math.random() * (b - a);
  const layer = document.createElement("div");
  layer.className = "gems";
  layer.setAttribute("aria-hidden", "true");
  if (!reduce) layer.classList.add("live");

  for (let i = 0; i < COUNT; i++) {
    // spread top-to-bottom; most gems hug the page edges so text stays readable
    const top = ((i + Math.random() * 0.8) / COUNT) * 100;
    const edge = Math.random() < 0.65;
    const left = edge ? (Math.random() < 0.5 ? rnd(1, 11) : rnd(86, 95)) : rnd(12, 85);
    const size = rnd(MIN, MAX);
    const el = document.createElement("div");
    el.className = "gem";
    el.style.cssText =
      `left:${left}%;top:${top}%;width:${size}px;height:${size}px;` +
      `--depth:${rnd(-0.15, 0.15).toFixed(3)};--rot:${rnd(6, 16).toFixed(1)}deg;` +
      `--fd:${rnd(5, 9).toFixed(1)}s;--sh:${rnd(3.5, 6).toFixed(1)}s;--shd:${rnd(0, 3).toFixed(1)}s;` +
      `--tw:${rnd(3, 5).toFixed(1)}s;--td:${rnd(0, 3).toFixed(1)}s;` +
      `--spx:${rnd(60, 85).toFixed(0)}%;--spy:${rnd(-5, 15).toFixed(0)}%`;
    el.innerHTML =
      `<div class="gem-fly"><div class="gem-float"><i class="glow"></i>` +
      `<div class="gem-body">${gemSVG(PALETTES[i % PALETTES.length])}<i class="sheen"></i></div>` +
      `<i class="sparkle"></i></div></div>`;
    layer.appendChild(el);
  }
  document.body.appendChild(layer);

  const gems = [...layer.querySelectorAll(".gem")];
  if (reduce) { gems.forEach((g) => g.classList.add("in")); return; }

  // Burst in when each gem first enters the screen
  const art = document.querySelector(".elysar");
  const io = new IntersectionObserver(
    (entries) =>
      entries.forEach((e) => {
        if (!e.isIntersecting) return;
        const g = e.target;
        io.unobserve(g);
        const r = g.getBoundingClientRect();
        let dx, dy;
        const ar = art && art.getBoundingClientRect();
        if (ar && r.top < innerHeight * 0.9 && ar.bottom > 0) {
          // from the hero image toward the gem, capped so the flight stays short
          dx = ar.left + ar.width / 2 - (r.left + r.width / 2);
          dy = ar.top + ar.height / 2 - (r.top + r.height / 2);
          const len = Math.hypot(dx, dy) || 1;
          const k = Math.min(1, 520 / len);
          dx *= k; dy *= k;
        } else {
          const a = Math.random() * Math.PI * 2;
          dx = Math.cos(a) * 220; dy = Math.sin(a) * 220;
        }
        const fly = g.firstElementChild;
        fly.style.setProperty("--dx", dx.toFixed(0) + "px");
        fly.style.setProperty("--dy", dy.toFixed(0) + "px");
        g.style.setProperty("--sd", rnd(0, 0.5).toFixed(2) + "s");
        g.classList.add("in");
      }),
    { threshold: 0.01 }
  );
  setTimeout(() => gems.forEach((g) => io.observe(g)), 500);

  // Slow parallax drift while scrolling
  let ticking = false;
  addEventListener("scroll", () => {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(() => {
      layer.style.setProperty("--sy", scrollY);
      ticking = false;
    });
  }, { passive: true });
})();
