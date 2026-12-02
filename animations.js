// Page animations: hero entrance, scroll reveal, card tilt, cart feedback, scroll progress
(() => {
  window.__animReady = true;
  const root = document.documentElement;
  if (!root.classList.contains("anim")) return; // reduced motion or disabled

  try {
    const $ = (s, r = document) => r.querySelector(s);
    const $$ = (s, r = document) => [...r.querySelectorAll(s)];
    const finePointer = matchMedia("(hover: hover) and (pointer: fine)").matches;

    // 1) Hero entrance: staggered
    [".header", ".welcome", ".content h1", ".paragraph", ".search", ".elysar"].forEach((sel, i) => {
      const el = $(sel);
      if (!el) return;
      el.classList.add("hero-item");
      el.style.setProperty("--i", i);
    });
    requestAnimationFrame(() =>
      requestAnimationFrame(() => $$(".hero-item").forEach((el) => el.classList.add("in")))
    );

    // 2) Scroll reveal
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("in");
            io.unobserve(e.target);
          }
        }),
      { threshold: 0.12 }
    );
    const reveal = (el, i = 0) => {
      el.classList.add("reveal");
      el.style.setProperty("--i", i);
      io.observe(el);
    };
    [".trending", ".tabs", ".about h2", ".about p"].forEach((sel, i) => {
      const el = $(sel);
      if (el) reveal(el, 0);
    });

    // Product cards are re-rendered on filter/search, so watch the grid
    const grid = $("#productGrid");
    const revealCards = () =>
      $$(".card", grid).forEach((c, i) => {
        if (!c.classList.contains("reveal")) reveal(c, i % 6);
      });
    if (grid) {
      new MutationObserver(revealCards).observe(grid, { childList: true });
      revealCards();
    }

    // 3) Scroll progress bar
    const bar = $("#progress");
    const onScroll = () => {
      const max = root.scrollHeight - innerHeight;
      bar.style.transform = `scaleX(${max > 0 ? scrollY / max : 0})`;
    };
    addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    // 4) Hero image parallax (mouse only)
    const hero = $(".hero"), art = $(".elysar");
    if (finePointer && hero && art) {
      let tx = 0, ty = 0, x = 0, y = 0, raf = null;
      const loop = () => {
        x += (tx - x) * 0.08;
        y += (ty - y) * 0.08;
        art.style.translate = `${x}px ${y}px`;
        raf = Math.abs(tx - x) > 0.1 || Math.abs(ty - y) > 0.1 ? requestAnimationFrame(loop) : null;
      };
      const kick = () => { if (!raf) raf = requestAnimationFrame(loop); };
      hero.addEventListener("pointermove", (e) => {
        const r = hero.getBoundingClientRect();
        tx = ((e.clientX - r.left) / r.width - 0.5) * -24;
        ty = ((e.clientY - r.top) / r.height - 0.5) * -18;
        kick();
      });
      hero.addEventListener("pointerleave", () => { tx = 0; ty = 0; kick(); });
    }

    // 5) Card tilt (mouse only)
    if (finePointer && grid) {
      let current = null;
      const reset = () => { if (current) { current.classList.remove("tilt"); current = null; } };
      grid.addEventListener("pointermove", (e) => {
        const card = e.target.closest(".card");
        if (card !== current) { reset(); current = card; }
        if (!card) return;
        const r = card.getBoundingClientRect();
        const px = (e.clientX - r.left) / r.width - 0.5;
        const py = (e.clientY - r.top) / r.height - 0.5;
        card.style.setProperty("--ry", `${px * 10}deg`);
        card.style.setProperty("--rx", `${-py * 10}deg`);
        card.classList.add("tilt");
      });
      grid.addEventListener("pointerleave", reset);
    }

    // 6) Add-to-cart: the pack icon flies into the floating cart + button feedback
    const floatCart = $("#floatCart");
    const flyToCart = (btn) => {
      const card = btn.closest(".card");
      const src = card && $(".thumb", card);
      if (!src || !floatCart) return;
      const s = src.getBoundingClientRect(), t = floatCart.getBoundingClientRect();
      const size = 56;
      const x0 = s.left + s.width / 2 - size / 2, y0 = s.top + s.height / 2 - size / 2;
      const dx = t.left + t.width / 2 - size / 2 - x0, dy = t.top + t.height / 2 - size / 2 - y0;
      const fly = document.createElement("div");
      fly.className = "fly-item " + (card.classList.contains("pubg") ? "pubg" : "freefire");
      fly.textContent = src.textContent;
      fly.setAttribute("aria-hidden", "true");
      fly.style.cssText = `left:${x0}px;top:${y0}px;width:${size}px;height:${size}px`;
      document.body.appendChild(fly);
      const a = fly.animate(
        [
          { transform: "translate(0,0) scale(.6)", opacity: 0.9 },
          { transform: `translate(${dx * 0.45}px,${dy * 0.45 - 80}px) scale(1.15)`, opacity: 1, offset: 0.4 },
          { transform: `translate(${dx}px,${dy}px) scale(.3)`, opacity: 0.7 },
        ],
        { duration: 800, easing: "cubic-bezier(.45,0,.55,1)" }
      );
      a.onfinish = () => {
        fly.remove();
        floatCart.classList.remove("hit");
        void floatCart.offsetWidth; // restart the animation
        floatCart.classList.add("hit");
      };
      a.oncancel = () => fly.remove();
    };

    document.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-add]");
      if (!btn) return;
      flyToCart(btn); // every click flies, even during the "Added" state
      if (btn.classList.contains("added")) return;
      const label = btn.textContent;
      btn.textContent = typeof tr === "function" ? tr("added") : "Added ✓";
      btn.classList.add("added");
      setTimeout(() => { btn.textContent = label; btn.classList.remove("added"); }, 900);
    });
    const count = $("#cartCount"), cartBtn = $("#cartBtn");
    if (count && cartBtn) {
      new MutationObserver(() => {
        cartBtn.classList.remove("bump");
        void cartBtn.offsetWidth; // restart the animation
        cartBtn.classList.add("bump");
      }).observe(count, { childList: true, characterData: true, subtree: true });
    }
  } catch (err) {
    console.error("Animations disabled:", err);
    root.classList.remove("anim");
  }
})();
