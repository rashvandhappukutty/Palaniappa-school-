(() => {
  const root = document.documentElement, $ = (s, c = document) => [...c.querySelectorAll(s)];
  const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
  root.classList.add("js");
  const intro = document.getElementById("intro");

  // split hero title into words that slide up
  const h1 = document.querySelector(".hero h1"); let wi = 0;
  const split = (node) => $(":scope > *, :scope", node).length && [...node.childNodes].forEach((n) => {
    if (n.nodeType === 3) {
      const f = document.createDocumentFragment();
      n.textContent.split(/(\s+)/).forEach((t) => {
        if (!t.trim()) return f.append(t);
        const w = document.createElement("span"); w.className = "w";
        w.innerHTML = `<span style="--i:${wi++}">${t}</span>`; f.append(w);
      });
      n.replaceWith(f);
    } else if (n.nodeType === 1 && n.tagName !== "BR") split(n);
  });
  if (h1) split(h1);

  // reveal targets, staggered inside each group
  const groups = [".hero__content > :not(h1)", ".hero__chips .chip", ".welcome__intro > *", ".welcome__copy > *", ".fact",
    ".section-heading > *", ".grade-path", ".about__visual", ".about__copy > *", ".value", ".facility", ".learning-card",
    ".achievement-card", ".achievement-note", ".life__copy > *", ".life__image", ".admissions__intro > *", ".step",
    ".visit__inner > *", ".contact__intro > *", ".contact-form", ".footer__top > *"];
  groups.forEach((g) => $(g).forEach((el, i) => { el.dataset.r = ""; el.style.setProperty("--d", `${Math.min(i % 8, 7) * 90}ms`); }));
  $(".learning-card, .achievement-card, .step, .chip").forEach((el) => el.dataset.mag = "");

  const countUp = (el, to, ms = 1600) => { const t0 = performance.now();
    const f = (t) => { const p = Math.min((t - t0) / ms, 1); el.textContent = Math.round(to * (1 - Math.pow(1 - p, 3))) + "%"; p < 1 && requestAnimationFrame(f); };
    requestAnimationFrame(f); };

  function start() {
    root.classList.add("hero-on");
    const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }), { threshold: .15, rootMargin: "0px 0px -6% 0px" });
    $("[data-r]").forEach((el) => io.observe(el));
    $(".chip strong, .achievement-card__headline").forEach((el) => { if (/^\d+%$/.test(el.textContent.trim())) countUp(el, parseInt(el.textContent)); });
  }

  // opening sequence
  if (!intro || still) { intro && intro.remove(); $("[data-r]").forEach((e) => e.classList.add("in")); root.classList.add("hero-on"); }
  else {
    document.body.classList.add("is-loading");
    const num = intro.querySelector(".intro__count"), t0 = performance.now(), DUR = 2600; let done = false;
    const tick = (t) => { const p = Math.min((t - t0) / DUR, 1); num.textContent = Math.round(p * 100); p < 1 ? requestAnimationFrame(tick) : finish(); };
    const finish = () => { if (done) return; done = true; intro.classList.add("intro--go"); document.body.classList.remove("is-loading");
      setTimeout(start, 650); setTimeout(() => intro.remove(), 1700); };
    requestAnimationFrame(tick); intro.addEventListener("click", finish);
  }

  // scroll: progress bar + hero parallax
  const bar = document.querySelector(".progress"), img = document.querySelector(".hero__image");
  addEventListener("scroll", () => { const y = scrollY, h = root.scrollHeight - innerHeight;
    bar && (bar.style.transform = `scaleX(${h ? y / h : 0})`); img && y < innerHeight && img.style.setProperty("--py", `${y * .22}px`); }, { passive: true });

  // cursor ring + magnetic cards (mouse only)
  if (matchMedia("(pointer: fine)").matches && !still) {
    const ring = document.querySelector(".cursor"); let x = innerWidth / 2, y = x, rx = x, ry = y;
    addEventListener("pointermove", (e) => { x = e.clientX; y = e.clientY; ring.classList.add("on"); });
    (function loop() { rx += (x - rx) * .16; ry += (y - ry) * .16; ring.style.transform = `translate(${rx}px,${ry}px)`; requestAnimationFrame(loop); })();
    document.addEventListener("pointerover", (e) => ring.classList.toggle("big", !!e.target.closest("a, button, [data-mag]")));
    $("[data-mag]").forEach((el) => {
      el.addEventListener("pointermove", (e) => { const b = el.getBoundingClientRect();
        el.style.translate = `${((e.clientX - b.left) / b.width - .5) * 10}px ${((e.clientY - b.top) / b.height - .5) * 10 - 4}px`; });
      el.addEventListener("pointerleave", () => (el.style.translate = ""));
    });
  }
})();
