// Scroll reveal + the live pattern demo (typing a wildcard rule and its impact).
const io = new IntersectionObserver((entries) => {
  for (const e of entries) if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
}, { threshold: 0.15 });
document.querySelectorAll(".reveal").forEach((el) => io.observe(el));

const demo = document.querySelector("[data-pattern-demo]");
if (demo) {
  const out = demo.querySelector(".pattern .digits");
  const count = demo.querySelector("[data-count]");
  const store = demo.querySelector("[data-store]");
  const time = demo.querySelector("[data-time]");
  const keys = [...demo.querySelectorAll(".keys i")];
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const patterns = ["900XXXXXXX", "305XXXXXXX", "8095XXXXXX", "212555XXXX"];
  let p = 0, i = 0;

  const fmt = (n) => n >= 1e6 ? `${+(n / 1e6).toFixed(1)}M` : n >= 1e3 ? `${+(n / 1e3).toFixed(1)}K` : `${n}`;
  const render = (s) => {
    out.innerHTML = [...s].map((c, k) => `${k === 3 || k === 6 ? " " : ""}${c === "X" ? `<span class="x">X</span>` : c}`).join("");
    const xs = (s.match(/X/g) || []).length;
    const full = s.length === 10;
    const n = full ? 10 ** xs : 0;
    count.textContent = full ? fmt(n) : "–";
    store.textContent = full ? (n * 64 >= 1e6 ? `${Math.round(n * 64 / 1e6)} MB` : `${Math.max(1, Math.round(n * 64 / 1e3))} KB`) : "–";
    time.textContent = full ? (n >= 1e6 ? `~${Math.max(1, Math.round(n / 1e6 * 25 / 60))} min` : "instant") : "–";
  };
  const press = (c) => {
    const k = keys.find((el) => el.textContent.trim() === c);
    if (!k) return;
    k.classList.add("on"); setTimeout(() => k.classList.remove("on"), 160);
  };
  const tick = () => {
    const target = patterns[p];
    if (i < target.length) {
      i++; press(target[i - 1]); render(target.slice(0, i));
      setTimeout(tick, target[i - 1] === "X" ? 140 : 220);
    } else {
      setTimeout(() => { p = (p + 1) % patterns.length; i = 0; render(""); tick(); }, 2600);
    }
  };
  if (reduce) render(patterns[0]); else tick();
}

document.querySelectorAll("[data-year]").forEach((el) => (el.textContent = new Date().getFullYear()));
