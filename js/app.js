/* =========================================================
   El Pulpito · lógica de la página
   ========================================================= */
(function () {
  const $ = (sel) => document.querySelector(sel);
  const listEl = $("#product-list");
  const previewEl = $("#preview");
  const filtersEl = document.querySelector(".filters");
  const modal = $("#modal");
  const modalBody = $("#modal-body");
  const canHover = window.matchMedia("(hover: hover) and (min-width: 901px)");

  const precio = (n) => "$" + n.toLocaleString("es-AR");
  const escapeHtml = (s) =>
    String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  /* ---------- WhatsApp ---------- */
  const waNumero = typeof WHATSAPP === "string" && /^\d{10,15}$/.test(WHATSAPP) ? WHATSAPP : "";
  const waLink = (texto) => `https://wa.me/${waNumero}?text=${encodeURIComponent(texto)}`;
  const waIcono = `<svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor" aria-hidden="true"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2a8.200 8.200 0 0 1-4.200-1.150l-.3-.18-3 .78.8-2.900-.2-.3A8.200 8.200 0 1 1 12 20.200Zm4.500-6.140c-.25-.12-1.460-.72-1.690-.8-.23-.08-.39-.12-.55.12-.17.25-.64.8-.78.97-.14.16-.29.18-.54.06a6.700 6.700 0 0 1-3.350-2.930c-.25-.43.25-.4.72-1.340.08-.16.04-.3-.02-.43-.06-.12-.55-1.330-.76-1.820-.2-.48-.4-.41-.55-.42h-.47c-.16 0-.43.06-.65.3-.23.25-.86.85-.86 2.060 0 1.220.88 2.390 1 2.560.13.16 1.740 2.660 4.220 3.730 1.570.68 2.180.74 2.970.62.48-.07 1.460-.6 1.670-1.180.2-.58.2-1.070.14-1.180-.06-.1-.22-.16-.47-.28Z"/></svg>`;
  if (waNumero) {
    const flotante = document.createElement("a");
    flotante.className = "wa-float";
    flotante.href = waLink("Hola, quería hacer una consulta.");
    flotante.target = "_blank";
    flotante.rel = "noopener noreferrer";
    flotante.setAttribute("aria-label", "Escribinos por WhatsApp");
    flotante.innerHTML = waIcono;
    document.body.appendChild(flotante);
  }

  /* ---------- Burbujas decorativas ---------- */
  const bubbles = document.querySelector(".bubbles");
  for (let i = 0; i < 22; i++) {
    const b = document.createElement("span");
    const size = 6 + Math.random() * 22;
    b.className = "bubble";
    b.style.width = b.style.height = size + "px";
    b.style.left = Math.random() * 100 + "%";
    b.style.animationDuration = 10 + Math.random() * 16 + "s";
    b.style.animationDelay = -Math.random() * 20 + "s";
    bubbles.appendChild(b);
  }

  /* ---------- Filtros ---------- */
  let filtroActual = "Todos";
  ["Todos", ...CATEGORIAS].forEach((cat) => {
    const btn = document.createElement("button");
    btn.className = "filter" + (cat === filtroActual ? " is-active" : "");
    btn.textContent = cat;
    btn.setAttribute("role", "tab");
    btn.addEventListener("click", () => {
      filtroActual = cat;
      filtersEl.querySelectorAll(".filter").forEach((f) => f.classList.toggle("is-active", f === btn));
      renderLista();
    });
    filtersEl.appendChild(btn);
  });

  /* ---------- Lista de precios ---------- */
  function renderLista() {
    listEl.innerHTML = "";
    const cats = filtroActual === "Todos" ? CATEGORIAS : [filtroActual];
    cats.forEach((cat) => {
      const productos = PRODUCTOS.filter((p) => p.categoria === cat);
      if (!productos.length) return;
      const title = document.createElement("li");
      title.className = "cat-title";
      title.textContent = cat;
      listEl.appendChild(title);

      productos.forEach((p) => {
        const li = document.createElement("li");
        li.className = "item";
        li.tabIndex = 0;
        li.innerHTML = `
          <span class="item__icon">${miniHtml(p)}</span>
          <span class="item__info">
            <div class="item__name">${escapeHtml(p.nombre)}${p.destacado ? '<span class="item__badge">Del día</span>' : ""}</div>
            <div class="item__desc">${escapeHtml(p.descripcion || "")}</div>
          </span>
          ${p.precio
            ? `<span class="item__dots"></span><span class="item__price">${precio(p.precio)} <span class="item__unit">/${escapeHtml(p.unidad || "")}</span></span>`
            : `<span class="item__cta" aria-hidden="true">Receta →</span>`}`;

        const mini = li.querySelector(".item__thumb");
        if (mini) mini.addEventListener("error", () => mini.replaceWith(p.emoji || "🐟"), { once: true });

        const mostrar = () => {
          if (!canHover.matches) return;
          listEl.querySelectorAll(".item.is-active").forEach((el) => el.classList.remove("is-active"));
          li.classList.add("is-active");
          renderPreview(p);
        };
        li.addEventListener("mouseenter", mostrar);
        li.addEventListener("focus", mostrar);
        li.addEventListener("click", () => abrirModal(p));
        li.addEventListener("keydown", (e) => {
          if (e.key === "Enter" || e.key === " ") { e.preventDefault(); abrirModal(p); }
        });
        listEl.appendChild(li);
      });
    });
  }

  /* ---------- Bloques reutilizables ---------- */
  // Miniatura de la lista (assets/productos/mini); si no hay foto, el emoji
  function miniHtml(p) {
    if (!p.imagen) return p.emoji || "🐟";
    const src = p.imagen.replace("assets/productos/", "assets/productos/mini/");
    return `<img class="item__thumb" src="${escapeHtml(src)}" alt="" width="56" height="56" loading="lazy" decoding="async" />`;
  }

  function mediaHtml(p) {
    const emoji = `<span class="media__emoji" aria-hidden="true">${p.emoji || "🐟"}</span>`;
    // si la foto no carga, queda el emoji (ver activarFotos)
    const visual = p.imagen
      ? `<img class="media__bg" src="${escapeHtml(p.imagen)}" alt="" aria-hidden="true" />
         <img class="media__img" src="${escapeHtml(p.imagen)}" alt="${escapeHtml(p.nombre)}" data-emoji="${escapeHtml(p.emoji || "🐟")}" />`
      : emoji;
    const credito = p.imagen && p.credito
      ? `<span class="media__credit">Foto: ${escapeHtml(p.credito)}</span>`
      : "";
    return `
      <div class="media">
        ${visual}
        ${p.precio ? `<span class="media__price">${precio(p.precio)} / ${escapeHtml(p.unidad || "")}</span>` : ""}
        <span class="media__tag">${escapeHtml(p.categoria)}</span>
        ${credito}
      </div>`;
  }

  function recetaHtml(r) {
    if (!r) return "";
    const meta = r.tiempo ? `<div class="recipe__meta">⏱ ${escapeHtml(r.tiempo)}</div>` : "";
    const cuerpo = r.pasos
      ? `<ol class="recipe__steps">${r.pasos.map((s) => `<li>${escapeHtml(s)}</li>`).join("")}</ol>`
      : `<p style="margin:0;line-height:1.6">${escapeHtml(r.descripcion || "")}</p>`;
    const tip = r.tip ? `<p class="recipe__tip">💡 ${escapeHtml(r.tip)}</p>` : "";
    return `
      <div class="recipe">
        <h4 class="recipe__title">🍳 ${escapeHtml(r.titulo)}</h4>
        ${meta}${cuerpo}${tip}
      </div>`;
  }

  function detalleHtml(p, { compacto = false, idTitulo = "" } = {}) {
    const chips = (p.coccion || []).map((c) => `<span class="chip">${escapeHtml(c)}</span>`).join("");
    const masPasos = compacto && p.receta && p.receta.pasos && p.receta.pasos.length > 3;
    return `
      ${mediaHtml(p)}
      <div class="detail">
        <h3 class="detail__name" ${idTitulo ? `id="${idTitulo}"` : ""}>${escapeHtml(p.nombre)}</h3>
        <p class="detail__desc">${escapeHtml(p.descripcion || "")}</p>
        ${chips ? `<div class="chips">${chips}</div>` : ""}
        ${waNumero ? `<a class="wa-btn" href="${escapeHtml(waLink(`Hola, ¿tienen ${p.nombre} hoy?`))}" target="_blank" rel="noopener noreferrer">${waIcono} Consultar si hay hoy</a>` : ""}
        ${recetaHtml(p.receta)}
        ${compacto ? `<button class="preview__more">${masPasos ? "Ver receta completa →" : "Ampliar →"}</button>` : ""}
      </div>`;
  }

  // Reemplaza por el emoji cualquier foto de producto que no pueda cargarse
  function activarFotos(cont) {
    cont.querySelectorAll(".media img[data-emoji]").forEach((img) => {
      img.addEventListener("error", () => {
        const span = document.createElement("span");
        span.className = "media__emoji";
        span.setAttribute("aria-hidden", "true");
        span.textContent = img.dataset.emoji;
        const fondo = img.parentElement.querySelector(".media__bg");
        if (fondo) fondo.remove();
        img.replaceWith(span);
      }, { once: true });
    });
  }

  /* ---------- Vista previa (hover) ---------- */
  function renderPreview(p) {
    previewEl.innerHTML = `<div class="preview__card">${detalleHtml(p, { compacto: true })}</div>`;
    activarFotos(previewEl);
    previewEl.querySelector(".preview__more").addEventListener("click", () => abrirModal(p));
  }

  /* ---------- Modal ---------- */
  let ultimoFoco = null;
  function abrirModal(p) {
    ultimoFoco = document.activeElement;
    modalBody.innerHTML = detalleHtml(p, { idTitulo: "modal-title" });
    activarFotos(modalBody);
    modal.hidden = false;
    document.body.style.overflow = "hidden";
    modal.querySelector(".modal__close").focus();
  }
  function cerrarModal() {
    modal.hidden = true;
    document.body.style.overflow = "";
    if (ultimoFoco) ultimoFoco.focus();
  }
  modal.addEventListener("click", (e) => { if (e.target.closest("[data-close]")) cerrarModal(); });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape" && !modal.hidden) cerrarModal(); });

  /* ---------- Locales ---------- */
  const DIAS = ["Domingo", "Lunes", "Martes", "Miércoles", "Jueves", "Viernes", "Sábado"];
  const ORDEN = [1, 2, 3, 4, 5, 6, 0]; // mostrar de lunes a domingo

  function estaAbierto(horario, ahora) {
    if (!horario || /cerrado/i.test(horario)) return false;
    const mins = ahora.getHours() * 60 + ahora.getMinutes();
    return horario.split("/").some((tramo) => {
      const m = tramo.match(/(\d{1,2}):(\d{2})\s*-\s*(\d{1,2}):(\d{2})/);
      if (!m) return false;
      const desde = +m[1] * 60 + +m[2];
      const hasta = +m[3] * 60 + +m[4];
      return mins >= desde && mins < hasta;
    });
  }

  function renderLocales() {
    const cont = $("#locations");
    const ahora = new Date();
    const hoy = ahora.getDay();
    LOCALES.forEach((l) => {
      const tieneHorario = Array.isArray(l.horarios);
      const abierto = tieneHorario && estaAbierto(l.horarios[hoy], ahora);
      const destino = l.lat != null ? `${l.lat},${l.lng}` : `${l.direccion}, ${l.ciudad}`;
      const tel = l.telefono ? l.telefono.replace(/\D/g, "").replace(/^0/, "") : "";

      const estado = tieneHorario
        ? `<span class="place__status ${abierto ? "place__status--open" : "place__status--closed"}">${abierto ? "● Abierto ahora" : "● Cerrado ahora"}</span>`
        : "";
      const horarios = tieneHorario
        ? `<table class="hours">${ORDEN.map(
            (d) => `<tr class="${d === hoy ? "is-today" : ""}"><td>${DIAS[d]}</td><td>${escapeHtml(l.horarios[d])}</td></tr>`
          ).join("")}</table>`
        : `<p class="place__nohours">🕒 Horarios a confirmar.${l.telefono ? ` Consultanos al <a href="tel:+54${tel}">${escapeHtml(l.telefono)}</a>.` : ""}</p>`;

      const card = document.createElement("article");
      card.className = "place";
      card.innerHTML = `
        ${mapaHtml(l)}
        <div class="place__body">
          <h3 class="place__name">${escapeHtml(l.nombre)}</h3>
          <p class="place__addr">📍 <span>${escapeHtml(l.direccion)}, ${escapeHtml(l.ciudad)}</span></p>
          ${l.telefono ? `<p class="place__addr">📞 <a href="tel:+54${tel}">${escapeHtml(l.telefono)}</a></p>` : ""}
          ${estado}
          ${horarios}
          <div class="place__links">
            <a class="place__link" href="https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(destino)}" target="_blank" rel="noopener">Cómo llegar →</a>
            ${l.google ? `<a class="place__link place__link--soft" href="${escapeHtml(l.google)}" target="_blank" rel="noopener">Ver en Google Maps</a>` : ""}
          </div>
        </div>`;
      cont.appendChild(card);
    });
  }

  // Mapa real de Google Maps con la ubicación del local
  function mapaHtml(l) {
    const q = l.lat != null ? `${l.lat},${l.lng}` : `${l.direccion}, ${l.ciudad}`;
    return `<iframe class="place__map" title="Mapa de ${escapeHtml(l.nombre)}" loading="lazy"
      referrerpolicy="no-referrer-when-downgrade"
      src="https://www.google.com/maps?q=${encodeURIComponent(q)}&z=16&hl=es&output=embed"></iframe>`;
  }

  /* ---------- Opiniones ---------- */
  function renderResenas() {
    const cont = $("#reviews");
    if (!cont || typeof RESENAS === "undefined") return;
    const estrellas = (n) => "★".repeat(n) + "☆".repeat(5 - n);
    cont.innerHTML = `
      <div class="rating">
        <div class="rating__score">${escapeHtml(RESENAS.promedio)}</div>
        <div class="rating__stars" aria-hidden="true">★★★★★</div>
        <p class="rating__total">Promedio de ${RESENAS.total} opiniones en Google</p>
        <ul class="rating__list">
          ${RESENAS.detalle.map((d) => `<li><span>${escapeHtml(d.local)}</span><strong>${escapeHtml(d.puntaje)} ★</strong><em>(${d.cantidad})</em></li>`).join("")}
        </ul>
      </div>
      <div class="quotes">
        ${RESENAS.destacadas.map((r) => `
          <figure class="quote">
            <div class="quote__stars" aria-label="${r.estrellas} de 5 estrellas">${estrellas(r.estrellas)}</div>
            <blockquote>“${escapeHtml(r.texto)}”</blockquote>
            <figcaption>${escapeHtml(r.autor)} <span>· Reseña en Google</span></figcaption>
          </figure>`).join("")}
      </div>`;
  }

  renderLista();
  renderLocales();
  renderResenas();
  $("#year").textContent = new Date().getFullYear();
})();
