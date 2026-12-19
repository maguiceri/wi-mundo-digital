/* =========================================================
   Wi Mundo Digital — interacciones
   Para cargar contenido real, editá solo los 3 arreglos de abajo
   (TRABAJOS, RESEÑAS, SERVICIOS). Si "src" está vacío se muestra
   un placeholder.
   ========================================================= */

// ---------- CONTENIDO EDITABLE ----------

// tipo: "cine" (horizontal 16:9) · "reel" (vertical 9:16) · "post" (imagen 4:5)
const TRABAJOS = [
  { tipo: "cine", titulo: "Video cinemático 01", cliente: "Cliente", src: "", poster: "" },
  { tipo: "reel", titulo: "Reel 01",             cliente: "Cliente", src: "", poster: "" },
  { tipo: "post", titulo: "Posteo 01",           cliente: "Cliente", src: "" },
  { tipo: "cine", titulo: "Video cinemático 02", cliente: "Cliente", src: "", poster: "" },
  { tipo: "reel", titulo: "Reel 02",             cliente: "Cliente", src: "", poster: "" },
  { tipo: "reel", titulo: "Reel 03",             cliente: "Cliente", src: "", poster: "" },
  { tipo: "post", titulo: "Posteo 02",           cliente: "Cliente", src: "" },
  { tipo: "cine", titulo: "Video cinemático 03", cliente: "Cliente", src: "", poster: "" },
  { tipo: "reel", titulo: "Reel 04",             cliente: "Cliente", src: "", poster: "" },
  { tipo: "post", titulo: "Posteo 03",           cliente: "Cliente", src: "" },
  { tipo: "cine", titulo: "Video cinemático 04", cliente: "Cliente", src: "", poster: "" },
  { tipo: "reel", titulo: "Reel 05",             cliente: "Cliente", src: "", poster: "" },
];

// frase: una frase REAL dicha por el cliente en su video
const RESEÑAS = [
  { frase: "Acá va una frase real del cliente, sacada de su video.", nombre: "Nombre del cliente", rubro: "Rubro / negocio", src: "", poster: "" },
  { frase: "Otra frase real, corta y con fuerza, que se lea al pasar.", nombre: "Nombre del cliente", rubro: "Rubro / negocio", src: "", poster: "" },
  { frase: "Una tercera historia, para que cada visitante encuentre la suya.", nombre: "Nombre del cliente", rubro: "Rubro / negocio", src: "", poster: "" },
];

// Borrador: el documento todavía no define los servicios.
const SERVICIOS = [
  { nombre: "Marketing",  texto: "Ordenamos tu presencia digital para que cada acción tenga un para qué: redes, comunicación y métricas que se entienden." },
  { nombre: "Estrategia", texto: "Antes de hacer, pensamos. Definimos a quién le hablás, qué decís y cómo te diferenciás." },
  { nombre: "Ventas",     texto: "Convertimos seguidores en clientes: embudos, mensajes y acciones pensadas para vender." },
  { nombre: "Contenido",  texto: "Producimos videos cinemáticos, reels y posteos que cuentan tu negocio como merece ser contado." },
  { nombre: "Publicidad", texto: "Campañas pagas en Meta y Google con presupuesto cuidado, seguimiento y resultados claros." },
];

document.documentElement.classList.add("js");

// ---------- UTILIDADES ----------
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
const GRADS = [
  "linear-gradient(135deg,#1d2208,#0d0d0d 60%)",
  "linear-gradient(160deg,#c8f20e,#3a4a06 55%,#0d0d0d)",
  "linear-gradient(200deg,#2b2b2b,#0d0d0d)",
  "radial-gradient(circle at 30% 20%,#9bbd0b,#1a1f06 60%,#0b0b0b)",
  "linear-gradient(120deg,#f2efe7 0%,#c9c5b8 40%,#2a2a2a 100%)",
  "linear-gradient(180deg,#222 0%,#11140a 100%)",
];
const LABEL = { cine: "Cinemático", reel: "Reel", post: "Posteo" };

document.getElementById("year").textContent = new Date().getFullYear();

// ---------- NAV ----------
const nav = $("#nav");
let lastY = scrollY;
const onNav = () => {
  const y = scrollY;
  nav.classList.toggle("is-scrolled", y > 40);
  // se esconde al bajar, vuelve al subir
  if (Math.abs(y - lastY) > 6) { nav.classList.toggle("is-hidden", y > lastY && y > innerHeight * 0.6); lastY = y; }
};
addEventListener("scroll", onNav, { passive: true }); onNav();

// ---------- MENÚ CELULAR ----------
(() => {
  const btn = $("#burger"), menu = $("#mobileMenu"), root = document.documentElement;
  const set = (open) => {
    root.classList.toggle("menu-open", open);
    btn.setAttribute("aria-expanded", String(open));
    btn.setAttribute("aria-label", open ? "Cerrar menú" : "Abrir menú");
    if (open) menu.hidden = false;
  };
  btn.addEventListener("click", () => set(!root.classList.contains("menu-open")));
  $$("a", menu).forEach((a) => a.addEventListener("click", () => set(false)));
  addEventListener("keydown", (e) => { if (e.key === "Escape") set(false); });
})();

// ---------- HERO: video según pantalla (horizontal web / vertical celular) ----------
(() => {
  const v = $(".hero__video");
  const mq = matchMedia("(max-width: 768px), (orientation: portrait) and (max-width: 1024px)");
  const load = () => {
    const src = mq.matches ? v.dataset.srcMobile : v.dataset.srcDesktop;
    if (v.getAttribute("src") === src) return;
    v.classList.remove("is-ready");
    v.src = src;
    v.play().catch(() => {});
  };
  v.addEventListener("canplay", () => v.classList.add("is-ready"));
  v.addEventListener("error", () => v.classList.remove("is-ready")); // sin archivo → queda el fondo provisorio
  mq.addEventListener("change", load);
  load();
})();

// ---------- HERO: palabra que rota cada ~2 s ----------
(() => {
  const words = ["todo", "marketing", "estrategia", "ventas", "contenido", "publicidad"];
  const box = $(".rotator");
  let i = 0;
  const fit = (el) => (box.style.width = el.getBoundingClientRect().width + "px");
  document.fonts.ready.then(() => fit($(".rotator__word", box)));
  if (reduce) return;
  setInterval(() => {
    const old = $(".rotator__word:not(.out)", box);
    i = (i + 1) % words.length;
    const nw = document.createElement("span");
    nw.className = "rotator__word in";
    nw.textContent = words[i];
    old.classList.add("out");
    old.style.position = "absolute"; old.style.left = "0"; old.style.top = "0";
    box.appendChild(nw);
    fit(nw);
    setTimeout(() => old.remove(), 500);
  }, 2000);
})();

// ---------- NOSOTROS: foto ----------
(() => {
  const ph = $(".photo-ph");
  const img = new Image();
  img.onload = () => { ph.style.backgroundImage = `url(${ph.dataset.img})`; ph.classList.add("has-img"); };
  img.src = ph.dataset.img;
})();

// ---------- LIGHTBOX ----------
const lb = $("#lightbox"), lbBody = $("#lightboxBody");
function openLightbox({ src, tipo = "cine", texto = "", g = GRADS[0] }) {
  lbBody.innerHTML = "";
  const ar = tipo === "reel" ? "9/16" : tipo === "post" ? "4/5" : "16/9";
  if (src) {
    const el = document.createElement(tipo === "post" ? "img" : "video");
    el.src = src;
    if (tipo !== "post") { el.controls = true; el.autoplay = true; el.playsInline = true; }
    el.onerror = () => showPh();
    lbBody.appendChild(el);
  } else showPh();
  function showPh() {
    lbBody.innerHTML = `<div class="ph-big" style="--ar:${ar};--g:${g}">${texto || "Contenido pendiente"}</div>`;
  }
  lb.showModal();
}
const closeLb = () => { lbBody.innerHTML = ""; lb.close(); };
$(".lightbox__close").onclick = closeLb;
lb.addEventListener("click", (e) => { if (e.target === lb) closeLb(); });
lb.addEventListener("close", () => (lbBody.innerHTML = ""));

// ---------- CONOCÉ A FLOPY Y ALE ----------
(() => {
  const box = $(".meet__player");
  box.addEventListener("click", () => {
    if ($("video", box)) return;
    const v = document.createElement("video");
    v.src = box.dataset.video; v.controls = true; v.autoplay = true; v.playsInline = true;
    v.onerror = () => { v.remove(); openLightbox({ texto: "Video pendiente: “Conocé a Flopy y Ale”<br>(assets/videos/conoce-flopy-y-ale.mp4)" }); };
    v.onplay = () => ($(".play", box).style.display = "none");
    box.appendChild(v);
  });
})();

// ---------- TRABAJOS: espiral 3D guiada por el scroll ----------
(() => {
  const section = $("#trabajos"), stage = $("#spiral");
  let items = [], cards = [];

  function build(filter) {
    items = TRABAJOS.map((t, k) => ({ ...t, g: GRADS[k % GRADS.length] }))
                    .filter((t) => filter === "all" || t.tipo === filter);
    stage.innerHTML = "";
    cards = items.map((t) => {
      const c = document.createElement("article");
      c.className = `card card--${t.tipo}`;
      c.tabIndex = 0;
      c.setAttribute("aria-label", `${LABEL[t.tipo]}: ${t.titulo}`);
      let media = `<div class="ph" style="--g:${t.g}"></div>`;
      if (t.src && t.tipo !== "post") media = `<video src="${t.src}" poster="${t.poster || ""}" muted loop playsinline preload="metadata"></video>`;
      if (t.src && t.tipo === "post") media = `<img src="${t.src}" alt="${t.titulo}" loading="lazy">`;
      c.innerHTML = `${media}${t.tipo !== "post" ? '<span class="card__play">▶</span>' : ""}
        <div class="card__meta"><span><b>${t.titulo}</b><br><small>${t.cliente}</small></span><span class="card__tag">${LABEL[t.tipo]}</span></div>`;
      const open = () => openLightbox({ src: t.src, tipo: t.tipo, g: t.g, texto: `${LABEL[t.tipo]} pendiente<br><small>${t.titulo}</small>` });
      c.addEventListener("click", open);
      c.addEventListener("keydown", (e) => { if (e.key === "Enter") open(); });
      stage.appendChild(c);
      return c;
    });
    // La sección mide más cuantas más piezas tenga (más recorrido de scroll)
    section.style.height = `${Math.max(260, items.length * 48 + 100)}vh`;
    render();
  }

  function render() {
    const r = section.getBoundingClientRect(), vh = innerHeight, vw = innerWidth;
    const total = section.offsetHeight - vh;
    const p = Math.min(1, Math.max(0, -r.top / total));
    const current = p * (items.length - 1);
    const mobile = vw < 760;
    const R = mobile ? vw * 0.55 : Math.min(vw * 0.46, 760); // radio de la espiral
    const step = mobile ? 0.62 : 0.72;                      // giro entre piezas (rad)
    const dy = vh * (mobile ? 0.2 : 0.16);                  // subida entre piezas
    cards.forEach((c, i) => {
      const d = i - current;
      const a = d * step;
      const x = Math.sin(a) * R;
      const z = (Math.cos(a) - 1) * R;
      const y = d * dy;
      const front = Math.cos(a);
      // las piezas que ya pasaron se desvanecen rápido para no tapar el título
      const fade = d < 0 ? Math.max(0, 1 + d * 0.95) : Math.max(0, 1 - d / 3.4);
      const vis = Math.max(0, Math.min(1, (front + 0.35) * 1.2)) * fade;
      c.style.transform = `translate(-50%,-50%) translate3d(${x}px,${y}px,${z}px) rotateY(${a}rad)`;
      c.style.opacity = vis.toFixed(3);
      c.style.zIndex = String(1000 + Math.round(z));
      c.style.pointerEvents = vis > 0.4 ? "auto" : "none";
      c.style.filter = Math.abs(d) < 0.5 ? "none" : `brightness(${(0.55 + 0.45 * Math.max(0, front)).toFixed(2)})`;
      const v = $("video", c);
      if (v) { if (Math.abs(d) < 0.6 && !reduce) v.play().catch(() => {}); else v.pause(); }
    });
  }

  let raf = 0;
  const onScroll = () => { if (!raf) raf = requestAnimationFrame(() => { raf = 0; render(); }); };
  addEventListener("scroll", onScroll, { passive: true });
  addEventListener("resize", onScroll);

  $$(".works__filters .chip").forEach((b) => b.addEventListener("click", () => {
    $$(".works__filters .chip").forEach((x) => { x.classList.toggle("is-active", x === b); x.setAttribute("aria-selected", x === b); });
    build(b.dataset.filter);
    scrollTo({ top: section.offsetTop, behavior: reduce ? "auto" : "smooth" });
  }));

  build("all");
})();

// ---------- RESEÑAS ----------
(() => {
  const list = $("#reviews");
  RESEÑAS.forEach((r, k) => {
    const el = document.createElement("article");
    el.className = "review";
    const g = GRADS[(k + 1) % GRADS.length];
    el.innerHTML = `
      <div class="review__quote">
        <blockquote data-anim="light">${r.frase}</blockquote>
        <p class="review__who"><b>${r.nombre}</b><span>· ${r.rubro}</span></p>
      </div>
      <div class="review__video" data-anim="tilt" role="button" tabindex="0" aria-label="Ver la historia de ${r.nombre}">
        ${r.poster ? `<img class="ph" src="${r.poster}" alt="" style="object-fit:cover;width:100%;height:100%">` : `<div class="ph" style="--g:${g}"></div>`}
        <span class="play" aria-hidden="true"><span>▶</span></span>
      </div>`;
    const box = $(".review__video", el);
    const play = () => {
      if (!r.src) return openLightbox({ tipo: "reel", g, texto: `Video pendiente<br><small>${r.nombre}</small>` });
      box.innerHTML = `<video src="${r.src}" controls autoplay playsinline></video>`;
    };
    box.addEventListener("click", play);
    box.addEventListener("keydown", (e) => { if (e.key === "Enter") play(); });
    list.appendChild(el);
  });
})();

// ---------- SERVICIOS (acordeón) ----------
(() => {
  const ol = $("#services");
  SERVICIOS.forEach((s, k) => {
    const li = document.createElement("li");
    li.className = "service" + (k === 0 ? " open" : "");
    li.dataset.anim = "slide";
    li.innerHTML = `
      <button class="service__btn" aria-expanded="${k === 0}"><span>${s.nombre}</span><span class="service__icon" aria-hidden="true">+</span></button>
      <div class="service__panel"><div><p>${s.texto}</p></div></div>`;
    $(".service__btn", li).addEventListener("click", () => {
      const open = !li.classList.contains("open");
      $$(".service", ol).forEach((x) => { x.classList.remove("open"); $(".service__btn", x).setAttribute("aria-expanded", "false"); });
      li.classList.toggle("open", open);
      $(".service__btn", li).setAttribute("aria-expanded", String(open));
    });
    ol.appendChild(li);
  });
})();

// =========================================================
// ANIMACIONES ATADAS AL SCROLL
// Todo se calcula a partir de la posición en pantalla, así que
// al volver hacia arriba cada animación se deshace sola.
// =========================================================
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));

// Envuelve cada palabra (respetando <em>, <br>, etc.)
function splitWords(el, cls) {
  const walk = (node) => {
    [...node.childNodes].forEach((n) => {
      if (n.nodeType === 3) {
        const frag = document.createDocumentFragment();
        n.textContent.split(/(\s+)/).forEach((part) => {
          if (!part) return;
          if (/^\s+$/.test(part)) { frag.appendChild(document.createTextNode(" ")); return; }
          if (cls === "light") {
            const s = document.createElement("span"); s.className = "lw"; s.textContent = part; frag.appendChild(s);
          } else {
            const o = document.createElement("span"); o.className = "wd";
            const i = document.createElement("span"); i.className = "wi"; i.textContent = part;
            o.appendChild(i); frag.appendChild(o);
          }
        });
        n.replaceWith(frag);
      } else if (n.nodeType === 1 && n.tagName !== "BR" && !n.classList.contains("rotator")) walk(n);
    });
  };
  walk(el);
  return $$(cls === "light" ? ".lw" : ".wi", el);
}

const anims = $$("[data-anim]").map((el) => {
  const type = el.dataset.anim;
  const a = { el, type, last: -1 };
  if (type === "words") a.words = splitWords(el, "words");
  if (type === "light") a.words = splitWords(el, "light");
  return a;
});

const heroContent = $("#heroContent"), heroLines = $$(".hero__title .line");
const heroBg = [$(".hero__video"), $(".hero__placeholder")];
const bandRows = $$(".band__row span"), band = $(".band");

function frame() {
  const vh = innerHeight;

  // Hero: el texto sube, se separa y se apaga; el fondo hace zoom
  const hp = clamp(scrollY / vh);
  heroContent.style.transform = `translateY(${-hp * 140}px)`;
  heroContent.style.opacity = String(clamp(1 - hp * 1.3));
  heroLines[0].style.translate = `${-hp * 12}vw 0`;
  heroLines[1].style.translate = `${hp * 6}vw 0`;
  heroBg.forEach((b) => (b.style.transform = `scale(${1 + hp * 0.18})`));

  // Cinta: se mueve hacia un lado al bajar y vuelve al subir
  const br = band.getBoundingClientRect();
  if (br.bottom > -200 && br.top < vh + 200) {
    const off = (vh - br.top) * 0.45;
    bandRows[0].style.transform = `translateX(${-off}px)`;
    bandRows[1].style.transform = `translateX(${off - vw3()}px)`;
  }

  anims.forEach((a) => {
    const r = a.el.getBoundingClientRect();
    if (r.bottom < -vh * 0.5 && a.last === 1) return;   // muy arriba y ya completo
    if (r.top > vh * 1.5 && a.last === 0) return;       // muy abajo y ya en cero
    let p;
    if (a.type === "light") p = clamp((vh * 0.85 - r.top) / (r.height + vh * 0.3));
    else if (a.type === "twist") p = r.top < vh * 0.78 ? 1 : 0;
    else p = clamp((vh - r.top) / (vh * 0.55));
    if (p === a.last) return;
    a.last = p;

    if (a.type === "words") {
      const n = a.words.length, k = 0.3;
      a.words.forEach((w, i) => {
        const wp = clamp(p * (1 + (n - 1) * k) - i * k);
        w.style.transform = `translateY(${(1 - wp) * 115}%) rotate(${(1 - wp) * 8}deg)`;
      });
    } else if (a.type === "light") {
      const n = a.words.length;
      a.words.forEach((w, i) => (w.style.opacity = String(0.14 + 0.86 * clamp(p * (n + 3) - i))));
    } else if (a.type === "twist") {
      a.el.classList.toggle("on", p === 1);
    } else {
      a.el.style.setProperty("--p", p.toFixed(4));
    }
  });
}
const vw3 = () => innerWidth * 0.6;

if (reduce) {
  anims.forEach((a) => {
    a.el.style.setProperty("--p", 1);
    if (a.type === "twist") a.el.classList.add("on");
  });
} else {
  let ticking = false;
  const req = () => { if (!ticking) { ticking = true; requestAnimationFrame(() => { ticking = false; frame(); }); } };
  addEventListener("scroll", req, { passive: true });
  addEventListener("resize", req);
  frame();
}

// ---------- Botones "magnéticos" (siguen un poco al mouse) ----------
if (!reduce && matchMedia("(pointer: fine)").matches) {
  $$(".btn--acid, .play, .hero__scroll").forEach((b) => {
    b.addEventListener("pointermove", (e) => {
      const r = b.getBoundingClientRect();
      const x = e.clientX - (r.left + r.width / 2), y = e.clientY - (r.top + r.height / 2);
      b.style.translate = `${x * 0.25}px ${y * 0.3}px`;
    });
    b.addEventListener("pointerleave", () => (b.style.translate = "0 0"));
    b.style.transition = (getComputedStyle(b).transition || "") + ", translate .35s cubic-bezier(.2,.7,.1,1)";
  });
}
