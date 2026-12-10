/* =========================================================
   El Pulpito · del cielo al fondo del mar
   - Parallax del sol, las nubes y la portada al scrollear
   - Profundidad medida desde la superficie (línea de las olas)
   - Peces, tortuga, medusas y rocas a lo largo del recorrido
   - Las secciones aparecen suavemente al llegar a ellas
   ========================================================= */
(function () {
  const root = document.documentElement;
  const body = document.body;
  const hero = document.querySelector(".hero");
  const sun = document.querySelector(".sun");
  const clouds = document.querySelector(".clouds");
  const heroContent = document.querySelector(".hero__content");
  const valueEl = document.querySelector(".depth__value");
  const PROFUNDIDAD_MAX = 40; // metros que marca el medidor al llegar a la arena
  const reducido = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- Scroll: parallax + profundidad ---------- */
  let pendiente = false;
  function actualizar() {
    pendiente = false;
    const y = window.scrollY;
    const vh = window.innerHeight;
    const docH = document.documentElement.scrollHeight;
    const heroAlto = hero.offsetHeight;
    const superficie = hero.offsetTop + heroAlto;

    // Parallax del cielo: el sol y las nubes "se quedan atrás" mientras bajamos
    if (!reducido && y < heroAlto * 1.2) {
      if (sun) sun.style.transform = `translateY(${y * 0.45}px)`;
      if (clouds) clouds.style.transform = `translateY(${y * 0.25}px)`;
      heroContent.style.transform = `translateY(${y * 0.28}px)`;
      heroContent.style.opacity = Math.max(0, 1 - y / (heroAlto * 0.75)).toFixed(3);
    }

    // Profundidad: 0 cuando la superficie toca el borde inferior de la pantalla, 1 en la arena
    const d = Math.min(1, Math.max(0, (y + vh - superficie) / (docH - superficie)));
    root.style.setProperty("--depth", d.toFixed(4));
    body.classList.toggle("is-underwater", y + vh * 0.5 > superficie);
    const metros = Math.round(d * PROFUNDIDAD_MAX);
    if (valueEl) valueEl.textContent = (metros ? "-" : "") + metros + " m";
  }
  const pedir = () => { if (!pendiente) { pendiente = true; requestAnimationFrame(actualizar); } };
  window.addEventListener("scroll", pedir, { passive: true });
  window.addEventListener("resize", pedir);
  actualizar();

  /* ---------- Fotos de la portada ---------- */
  const fotos = [...document.querySelectorAll(".hero__photo")];
  const dotsEl = document.querySelector(".hero__dots");
  if (fotos.length > 1 && dotsEl) {
    let actual = 0;
    let timer = null;
    const dots = fotos.map((_, i) => {
      const b = document.createElement("button");
      b.className = "hero__dot" + (i === 0 ? " is-active" : "");
      b.setAttribute("aria-label", `Ver foto ${i + 1}`);
      b.addEventListener("click", () => { mostrarFoto(i); reiniciar(); });
      dotsEl.appendChild(b);
      return b;
    });
    function mostrarFoto(i) {
      fotos[actual].classList.remove("is-active");
      dots[actual].classList.remove("is-active");
      actual = (i + fotos.length) % fotos.length;
      fotos[actual].classList.add("is-active");
      dots[actual].classList.add("is-active");
    }
    function reiniciar() {
      clearInterval(timer);
      timer = setInterval(() => mostrarFoto(actual + 1), 6500);
    }
    reiniciar();
  }

  /* ---------- Aparición de secciones ---------- */
  const revelables = document.querySelectorAll(".section__head, .filters, .board, .story__inner, .rating, .quote, .place");
  if ("IntersectionObserver" in window && !reducido) {
    const obs = new IntersectionObserver((entradas) => {
      entradas.forEach((e) => {
        if (e.isIntersecting) { e.target.classList.add("is-visible"); obs.unobserve(e.target); }
      });
    }, { threshold: 0.12 });
    revelables.forEach((el, i) => {
      el.classList.add("reveal");
      if (el.matches(".place, .quote")) el.style.transitionDelay = (i % 3) * 0.12 + "s";
      obs.observe(el);
    });
  }

  /* ---------- Vida marina ---------- */
  const mar = document.querySelector(".sealife");
  if (!mar) return;

  const pez = ({ color, aleta, rayas }) => `
    <svg viewBox="0 0 64 32">
      <path d="M48 16 L63 4 L59 16 L63 28 Z" fill="${aleta}"/>
      <path d="M4 16 C 14 2, 40 0, 50 16 C 40 32, 14 30, 4 16 Z" fill="${color}"/>
      ${rayas ? `<path d="M22 5 C 19 12, 19 20, 22 27 M34 5 C 31 12, 31 20, 34 27" stroke="${rayas}" stroke-width="4" fill="none"/>` : ""}
      <path d="M24 6 C 28 2, 34 2, 36 5" stroke="${aleta}" stroke-width="3" fill="none" stroke-linecap="round"/>
      <path d="M26 20 L 32 26 L 36 19 Z" fill="${aleta}" opacity=".8"/>
      <circle cx="13" cy="14" r="3" fill="#fff"/><circle cx="12.4" cy="13.8" r="1.5" fill="#123"/>
    </svg>`;

  const tortuga = `
    <svg viewBox="0 0 130 80">
      <ellipse cx="40" cy="16" rx="16" ry="7" fill="#6cc27e" transform="rotate(-30 40 16)"/>
      <ellipse cx="40" cy="64" rx="16" ry="7" fill="#6cc27e" transform="rotate(30 40 64)"/>
      <ellipse cx="98" cy="24" rx="10" ry="5" fill="#6cc27e" transform="rotate(30 98 24)"/>
      <ellipse cx="98" cy="56" rx="10" ry="5" fill="#6cc27e" transform="rotate(-30 98 56)"/>
      <circle cx="16" cy="40" r="11" fill="#7ed492"/>
      <circle cx="12" cy="37" r="2.2" fill="#123"/>
      <ellipse cx="66" cy="40" rx="38" ry="26" fill="#3f8f5a"/>
      <g fill="#5fb377">
        <path d="M66 22 l10 6 v12 l-10 6 l-10 -6 v-12 z"/>
        <path d="M46 30 l8 5 v10 l-8 5 l-8 -5 v-10 z"/>
        <path d="M86 30 l8 5 v10 l-8 5 l-8 -5 v-10 z"/>
      </g>
    </svg>`;

  const medusa = (color) => `
    <svg viewBox="0 0 60 90">
      <g class="jelly__bell">
        <path d="M6 30 C 6 8, 54 8, 54 30 C 46 34, 14 34, 6 30 Z" fill="${color}" opacity=".9"/>
        <path d="M14 22 C 18 14, 26 12, 30 12" stroke="#fff" stroke-opacity=".6" stroke-width="3" fill="none" stroke-linecap="round"/>
      </g>
      <g stroke="${color}" stroke-width="2.4" fill="none" stroke-linecap="round" opacity=".75">
        <path d="M16 34 C 12 48, 20 58, 14 74"/>
        <path d="M26 35 C 22 52, 30 62, 24 86"/>
        <path d="M36 35 C 40 52, 32 62, 38 84"/>
        <path d="M46 34 C 50 48, 42 58, 48 72"/>
      </g>
    </svg>`;

  // Roca lateral con algas (se dibuja pegada al borde izquierdo; las de la derecha se espejan)
  const roca = (tono) => `
    <svg viewBox="0 0 220 300">
      <g fill="none" stroke-linecap="round">
        <path class="sway" d="M60 120 C 50 90, 75 70, 62 40 C 55 22, 66 10, 62 0" stroke="#2e9e6a" stroke-width="7" opacity=".8"/>
        <path class="sway sway--slow" d="M110 150 C 120 120, 100 100, 114 74" stroke="#3fbf7f" stroke-width="6" opacity=".8"/>
      </g>
      <path d="M0 90 C 40 96, 60 120, 96 126 C 140 134, 132 176, 162 196 C 196 218, 186 262, 150 282 C 110 300, 50 290, 0 300 Z" fill="${tono}"/>
      <path d="M0 150 C 30 150, 50 170, 70 190 C 90 214, 70 250, 40 262 C 26 268, 10 266, 0 270 Z" fill="#ffffff" opacity=".06"/>
    </svg>`;

  // Posición vertical "top" en % de la página (la superficie está aprox. en 15-18 %)
  const PECES = [
    { top: 21, size: 56, color: "#ffb347", aleta: "#ff7a59", rayas: "#fff", dir: "right", dur: 26, delay: -4 },
    { top: 25, size: 32, color: "#ffd166", aleta: "#f4a259", dir: "left", dur: 20, delay: -12 },
    { top: 26.3, size: 28, color: "#ffd166", aleta: "#f4a259", dir: "left", dur: 20, delay: -12.6 },
    { top: 27.4, size: 30, color: "#ffd166", aleta: "#f4a259", dir: "left", dur: 20, delay: -13.3 },
    { top: 34, size: 62, color: "#ff8fab", aleta: "#e05780", dir: "right", dur: 32, delay: -18 },
    { top: 43, size: 46, color: "#b8f2e6", aleta: "#5eaaa8", dir: "left", dur: 24, delay: -6 },
    { top: 44.6, size: 38, color: "#b8f2e6", aleta: "#5eaaa8", dir: "left", dur: 24, delay: -6.8 },
    { top: 52, size: 58, color: "#c77dff", aleta: "#7b2cbf", dir: "right", dur: 36, delay: -10 },
    { top: 61, size: 50, color: "#ffb347", aleta: "#ff7a59", rayas: "#fff", dir: "left", dur: 28, delay: -15 },
    { top: 70, size: 66, color: "#4cc9f0", aleta: "#3a86ff", dir: "right", dur: 34, delay: -3 },
    { top: 79, size: 40, color: "#ffd166", aleta: "#f4a259", dir: "left", dur: 22, delay: -9 },
    { top: 86, size: 54, color: "#ff8fab", aleta: "#e05780", dir: "right", dur: 30, delay: -21 },
  ];

  PECES.forEach((p) => agregarNadador(pez(p), p));
  agregarNadador(tortuga, { top: 38, size: 120, dir: "right", dur: 55, delay: -30 });

  [
    { top: 56, left: 5, size: 48, color: "#ff9ecf", dur: 16, delay: 0 },
    { top: 74, left: 86, size: 58, color: "#c3a6ff", dur: 18, delay: -6 },
  ].forEach((m) => {
    const el = document.createElement("div");
    el.className = "jelly";
    el.style.cssText = `top:${m.top}%;left:${m.left}%;width:${m.size}px;--dur:${m.dur}s;--delay:${m.delay}s`;
    el.innerHTML = medusa(m.color);
    mar.appendChild(el);
  });

  [
    { top: 28, lado: "left", w: 170, tono: "rgba(255,255,255,.18)" },
    { top: 46, lado: "right", w: 210, tono: "rgba(14,80,130,.28)" },
    { top: 64, lado: "left", w: 230, tono: "rgba(14,80,130,.32)" },
    { top: 80, lado: "right", w: 180, tono: "rgba(10,60,110,.35)" },
  ].forEach((r) => {
    const el = document.createElement("div");
    el.className = "rock rock--" + r.lado;
    el.style.top = r.top + "%";
    el.style.width = `min(${r.w}px, 28vw)`;
    el.innerHTML = roca(r.tono);
    mar.prepend(el); // detrás de los peces
  });

  function agregarNadador(svg, p) {
    const el = document.createElement("div");
    el.className = "creature creature--" + p.dir;
    el.style.cssText = `top:${p.top}%;width:${p.size}px;--dur:${p.dur}s;--delay:${p.delay}s`;
    el.innerHTML = `<div class="creature__body">${svg}</div>`;
    mar.appendChild(el);
  }
})();
