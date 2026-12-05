/* Общие утилиты: хранилище, прогресс, аватары-заглушки, цвет, конфетти. */
(function () {
  const NS = "constellation.";
  const store = {
    get(k, d) { try { const v = localStorage.getItem(NS + k); return v == null ? d : JSON.parse(v); } catch (e) { return d; } },
    set(k, v) { try { localStorage.setItem(NS + k, JSON.stringify(v)); } catch (e) {} }
  };
  const visited = {
    list() { return store.get("visited", []); },
    has(s) { return this.list().includes(s); },
    add(s) { const l = this.list(); if (!l.includes(s)) { l.push(s); store.set("visited", l); } return l.length; },
    count() { return this.list().length; },
    reset() { store.set("visited", []); },
    /* выкидывает из прогресса удалённых и скрытых людей */
    prune(slugs) { const ok = new Set(slugs); const l = this.list().filter(s => ok.has(s)); store.set("visited", l); return l; }
  };
  const plural = (n, one, few, many) => { const a = Math.abs(n) % 100, b = a % 10; return a > 10 && a < 20 ? many : b > 1 && b < 5 ? few : b === 1 ? one : many; };
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const initials = name => name.trim().split(/\s+/).map(w => w[0]).slice(0, 2).join("").toUpperCase();

  function avatar(name, hue, size = 200) {
    const h2 = (hue + 40) % 360;
    const svg = `<svg xmlns='http://www.w3.org/2000/svg' width='${size}' height='${size}' viewBox='0 0 200 200'><defs><linearGradient id='g' x1='0' y1='0' x2='1' y2='1'><stop offset='0' stop-color='hsl(${hue},70%,52%)'/><stop offset='1' stop-color='hsl(${h2},72%,38%)'/></linearGradient></defs><rect width='200' height='200' fill='url(#g)'/><circle cx='160' cy='36' r='3' fill='rgba(255,255,255,.8)'/><circle cx='36' cy='150' r='2' fill='rgba(255,255,255,.6)'/><circle cx='178' cy='168' r='2.5' fill='rgba(255,255,255,.5)'/><text x='100' y='124' font-family='Georgia,serif' font-size='72' fill='rgba(255,255,255,.92)' text-anchor='middle'>${initials(name)}</text></svg>`;
    return "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg);
  }
  function imgFallback(img, name, hue) { img.onerror = null; img.src = avatar(name, hue); }
  function resolve(path) { if (!path) return ""; if (/^(https?:|data:)/.test(path)) return path; return (window.BASE || "") + path; }
  function rgb(hex) {
    const n = hex.replace("#", ""); const f = n.length === 3 ? n.split("").map(c => c + c).join("") : n;
    return [parseInt(f.slice(0, 2), 16), parseInt(f.slice(2, 4), 16), parseInt(f.slice(4, 6), 16)];
  }
  function ink(hex) { const [r, g, b] = rgb(hex); return (r * 299 + g * 587 + b * 114) / 1000 > 150 ? "#1b1030" : "#ffffff"; }
  function rgba(hex, a) { const [r, g, b] = rgb(hex); return `rgba(${r},${g},${b},${a})`; }

  /* конфетти — один canvas и один цикл на страницу */
  let cv, ctx, parts = [], raf = 0;
  function sizeCv() { const d = Math.min(devicePixelRatio || 1, 2); cv.width = innerWidth * d; cv.height = innerHeight * d; }
  function confetti(x, y, n = 90, colors) {
    colors = colors || ["#a78bfa", "#f472b6", "#60a5fa", "#fbbf24", "#34d399", "#e879f9"];
    if (!cv) { cv = document.createElement("canvas"); cv.className = "confetti-layer"; document.body.appendChild(cv); ctx = cv.getContext("2d"); addEventListener("resize", sizeCv); }
    sizeCv();
    const d = Math.min(devicePixelRatio || 1, 2);
    for (let i = 0; i < n; i++) {
      const a = Math.random() * Math.PI * 2, sp = (4 + Math.random() * 9) * d;
      parts.push({ x: x * d, y: y * d, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp - 6 * d, g: .22 * d,
        rot: Math.random() * 6.3, vr: (Math.random() - .5) * .3, s: (4 + Math.random() * 6) * d,
        c: colors[i % colors.length], life: 70 + Math.random() * 50, shape: Math.random() < .35 ? "circle" : "rect" });
    }
    if (!raf) tick();
  }
  function tick() {
    raf = requestAnimationFrame(tick);
    ctx.clearRect(0, 0, cv.width, cv.height);
    parts = parts.filter(p => p.life > 0 && p.y < cv.height + 40);
    for (const p of parts) {
      p.life--; p.vy += p.g; p.vx *= .985; p.x += p.vx + Math.sin(p.life * .2) * .6; p.y += p.vy; p.rot += p.vr;
      ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.rot); ctx.globalAlpha = Math.min(1, p.life / 40); ctx.fillStyle = p.c;
      if (p.shape === "circle") { ctx.beginPath(); ctx.arc(0, 0, p.s / 2, 0, 6.3); ctx.fill(); }
      else ctx.fillRect(-p.s / 2, -p.s / 4, p.s, p.s / 2);
      ctx.restore();
    }
    if (!parts.length) { cancelAnimationFrame(raf); raf = 0; ctx.clearRect(0, 0, cv.width, cv.height); }
  }

  window.UI = { store, visited, plural, esc, avatar, imgFallback, resolve, ink, rgba, confetti };
})();