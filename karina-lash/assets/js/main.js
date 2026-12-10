/* Karina Sarah · Lash & Nails — interações */
(() => {
  const WA = "5547999942287";
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];
  const waLink = (msg) => `https://wa.me/${WA}?text=${encodeURIComponent(msg)}`;
  const fine = window.matchMedia("(pointer: fine)").matches;
  const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- WhatsApp direto ---------- */
  const DIRECT = "Oii Karina! 🥰\nVim pelo seu site e gostaria de agendar um horário.";
  $$("[data-wa-direct]").forEach((a) => {
    a.href = waLink(DIRECT);
    a.target = "_blank";
    a.rel = "noopener";
  });

  /* ---------- toast ---------- */
  const toast = $("#toast");
  let tt;
  const say = (t) => {
    toast.textContent = t;
    toast.classList.add("is-on");
    clearTimeout(tt);
    tt = setTimeout(() => toast.classList.remove("is-on"), 2200);
  };

  /* ---------- nav ---------- */
  const nav = $("#nav");
  const onScroll = () => nav.classList.toggle("is-scrolled", scrollY > 30);
  addEventListener("scroll", onScroll, { passive: true });
  onScroll();
  $(".nav__toggle").addEventListener("click", (e) => {
    const open = nav.classList.toggle("is-open");
    e.currentTarget.setAttribute("aria-expanded", open);
  });
  $$(".nav__links a").forEach((a) => a.addEventListener("click", () => nav.classList.remove("is-open")));

  /* ---------- reveal ---------- */
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver(
      (es) => es.forEach((e) => {
        if (e.isIntersecting) { e.target.classList.add("is-in"); io.unobserve(e.target); }
      }),
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );
    $$(".reveal").forEach((el, i) => {
      el.style.transitionDelay = `${(i % 4) * 70}ms`;
      io.observe(el);
    });
  } else $$(".reveal").forEach((el) => el.classList.add("is-in"));

  /* ---------- magnetic buttons ---------- */
  if (fine && !calm) {
    $$(".magnetic").forEach((b) => {
      b.addEventListener("pointermove", (e) => {
        const r = b.getBoundingClientRect();
        const x = (e.clientX - r.left - r.width / 2) * 0.18;
        const y = (e.clientY - r.top - r.height / 2) * 0.28;
        b.style.transform = `translate(${x}px, ${y}px)`;
      });
      b.addEventListener("pointerleave", () => (b.style.transform = ""));
    });
  }

  /* ---------- hero tilt ---------- */
  const stage = $(".hero__stage");
  if (stage && fine && !calm) {
    const cards = $$(".polaroid", stage);
    const base = cards.map((c) => getComputedStyle(c).transform);
    $(".hero").addEventListener("pointermove", (e) => {
      const nx = e.clientX / innerWidth - 0.5;
      const ny = e.clientY / innerHeight - 0.5;
      cards.forEach((c, i) => {
        const d = (i + 1) * 9;
        c.style.transform = `${base[i] === "none" ? "" : base[i]} translate(${nx * d}px, ${ny * d}px)`;
      });
    });
  }

  /* ---------- sparkles ---------- */
  const cv = $("#sparkles");
  const ctx = cv.getContext("2d");
  let W, H, parts = [];
  const resize = () => {
    const dpr = Math.min(devicePixelRatio || 1, 2);
    W = cv.width = innerWidth * dpr;
    H = cv.height = innerHeight * dpr;
    cv.style.width = innerWidth + "px";
    cv.style.height = innerHeight + "px";
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  };
  resize();
  addEventListener("resize", resize);
  const COLORS = ["#c6a074", "#e7d2b4", "#c7837e", "#ffffff"];
  const spawn = (x, y, n = 1, spread = 1) => {
    for (let i = 0; i < n; i++)
      parts.push({
        x, y,
        vx: (Math.random() - 0.5) * 1.4 * spread,
        vy: (Math.random() - 0.8) * 1.4 * spread,
        r: Math.random() * 3 + 1.5,
        life: 1,
        c: COLORS[(Math.random() * COLORS.length) | 0],
        rot: Math.random() * Math.PI,
      });
  };
  const star = (p) => {
    ctx.save();
    ctx.translate(p.x, p.y);
    ctx.rotate(p.rot);
    ctx.globalAlpha = p.life;
    ctx.fillStyle = p.c;
    ctx.beginPath();
    const r = p.r;
    ctx.moveTo(0, -r * 2);
    ctx.quadraticCurveTo(0, 0, r * 2, 0);
    ctx.quadraticCurveTo(0, 0, 0, r * 2);
    ctx.quadraticCurveTo(0, 0, -r * 2, 0);
    ctx.quadraticCurveTo(0, 0, 0, -r * 2);
    ctx.fill();
    ctx.restore();
  };
  let last = 0;
  if (!calm) {
    if (fine)
      addEventListener("pointermove", (e) => {
        const now = performance.now();
        if (now - last > 40) { spawn(e.clientX, e.clientY, 1, 0.6); last = now; }
      }, { passive: true });
    addEventListener("click", (e) => spawn(e.clientX, e.clientY, 10, 2.2));
    const tick = () => {
      ctx.clearRect(0, 0, W, H);
      parts = parts.filter((p) => p.life > 0);
      parts.forEach((p) => {
        p.x += p.vx; p.y += p.vy; p.vy += 0.02; p.life -= 0.018; p.rot += 0.04;
        star(p);
      });
      requestAnimationFrame(tick);
    };
    tick();
  }

  /* ---------- gallery ---------- */
  const shots = $$(".shot");
  $$(".filter").forEach((f) =>
    f.addEventListener("click", () => {
      $$(".filter").forEach((x) => { x.classList.remove("is-active"); x.setAttribute("aria-selected", "false"); });
      f.classList.add("is-active");
      f.setAttribute("aria-selected", "true");
      const cat = f.dataset.filter;
      shots.forEach((s) => s.classList.toggle("is-hidden", cat !== "all" && s.dataset.cat !== cat));
    })
  );

  const lb = $("#lightbox"), lbImg = $("#lbImg"), lbCap = $("#lbCap");
  let idx = 0;
  const visible = () => shots.filter((s) => !s.classList.contains("is-hidden"));
  const show = (i) => {
    const v = visible();
    idx = (i + v.length) % v.length;
    const im = $("img", v[idx]);
    lbImg.src = im.src;
    lbImg.alt = im.alt;
    lbCap.textContent = $("figcaption", v[idx]).textContent;
  };
  shots.forEach((s) => s.addEventListener("click", () => {
    show(visible().indexOf(s));
    lb.hidden = false;
    document.body.style.overflow = "hidden";
  }));
  const close = () => { lb.hidden = true; document.body.style.overflow = ""; };
  $(".lightbox__close").addEventListener("click", close);
  $(".lightbox__nav--prev").addEventListener("click", () => show(idx - 1));
  $(".lightbox__nav--next").addEventListener("click", () => show(idx + 1));
  lb.addEventListener("click", (e) => { if (e.target === lb) close(); });
  addEventListener("keydown", (e) => {
    if (lb.hidden) return;
    if (e.key === "Escape") close();
    if (e.key === "ArrowLeft") show(idx - 1);
    if (e.key === "ArrowRight") show(idx + 1);
  });
  let sx = 0;
  lb.addEventListener("touchstart", (e) => (sx = e.touches[0].clientX), { passive: true });
  lb.addEventListener("touchend", (e) => {
    const dx = e.changedTouches[0].clientX - sx;
    if (Math.abs(dx) > 50) show(idx + (dx < 0 ? 1 : -1));
  });

  /* ---------- provador ---------- */
  const SHAPES = {
    amendoada: "M0,66 L0,30 C0,8 14,-12 22,-18 C30,-12 44,8 44,30 L44,66 Q22,76 0,66Z",
    quadrada: "M0,66 L0,-6 Q0,-12 6,-12 L38,-12 Q44,-12 44,-6 L44,66 Q22,76 0,66Z",
    redonda: "M0,66 L0,6 C0,-12 44,-12 44,6 L44,66 Q22,76 0,66Z",
  };
  const COLORS_T = [
    ["Nude rosé", "#e6b3a6"], ["Branco leite", "#f5efe9"], ["Rosa chiclete", "#f2a0bd"],
    ["Vermelho clássico", "#a3161f"], ["Marsala", "#6e1a2b"], ["Lilás", "#b8a1dc"],
    ["Azul bebê", "#a8d1ec"], ["Verde", "#2f7d50"], ["Dourado", "#c9a06a"], ["Preto", "#1c1718"],
  ];
  const state = { shape: "amendoada", style: "lisa", color: COLORS_T[0] };
  const FINGERS = [
    { x: 46, y: 168, r: -9, s: 0.84 },
    { x: 124, y: 88, r: -3, s: 0.96 },
    { x: 204, y: 56, r: 1, s: 1 },
    { x: 284, y: 100, r: 6, s: 0.95 },
  ];
  const NS = "http://www.w3.org/2000/svg";
  const g = $("#fingers");
  const mk = (tag, attrs) => {
    const el = document.createElementNS(NS, tag);
    Object.entries(attrs).forEach(([k, v]) => el.setAttribute(k, v));
    return el;
  };
  const nails = [];
  FINGERS.forEach((f, i) => {
    const fg = mk("g", { class: "finger", transform: `translate(${f.x} ${f.y}) rotate(${f.r} 32 200) scale(${f.s})` });
    fg.appendChild(mk("rect", { x: 0, y: 6, width: 64, height: 420, rx: 32, fill: "url(#skin)" }));
    fg.appendChild(mk("path", { d: "M8,110 Q32,118 56,110", stroke: "#cf9a80", "stroke-width": 1.5, fill: "none", opacity: 0.6 }));
    const ng = mk("g", { transform: "translate(10 12)" });
    const base = mk("path", { class: "nail-path", d: SHAPES.amendoada });
    const tip = mk("path", { class: "nail-path", d: SHAPES.amendoada, "clip-path": "url(#tipClip)" });
    const glit = mk("path", { d: SHAPES.amendoada, fill: "url(#glit)", opacity: 0 });
    const shine = mk("path", { d: "M8,46 C6,26 10,10 16,2", stroke: "url(#shine)", "stroke-width": 5, "stroke-linecap": "round", fill: "none", opacity: 0.9 });
    [base, tip, glit, shine].forEach((p) => ng.appendChild(p));
    fg.appendChild(ng);
    g.appendChild(fg);
    nails.push({ base, tip, glit });
    fg.style.transitionDelay = `${i * 60}ms`;
  });

  const paint = () => {
    const [, hex] = state.color;
    nails.forEach(({ base, tip, glit }) => {
      [base, tip, glit].forEach((p) => p.setAttribute("d", SHAPES[state.shape]));
      if (state.style === "francesinha") {
        base.setAttribute("fill", "#f2d3c9");
        base.setAttribute("fill-opacity", ".85");
        tip.setAttribute("fill", hex);
        tip.setAttribute("opacity", 1);
      } else {
        base.setAttribute("fill", hex);
        base.setAttribute("fill-opacity", "1");
        tip.setAttribute("opacity", 0);
      }
      glit.setAttribute("opacity", state.style === "glitter" ? 0.9 : 0);
    });
    $("#colorName").textContent = state.color[0];
    const styleName = { lisa: "Lisa", francesinha: "Francesinha", glitter: "Com brilho" }[state.style];
    const shapeName = state.shape[0].toUpperCase() + state.shape.slice(1);
    $("#tryonSend").href = waLink(
      `Oii Karina! 🥰\nMontei no provador do seu site e quero essa:\n💅 Formato: ${shapeName}\n🎨 Cor: ${state.color[0]}\n✨ Estilo: ${styleName}\nConsegue me passar os horários disponíveis?`
    );
  };
  const sw = $("#swatches");
  COLORS_T.forEach((c, i) => {
    const b = document.createElement("button");
    b.className = "swatch" + (i === 0 ? " is-on" : "");
    b.style.background = c[1];
    b.setAttribute("aria-label", c[0]);
    b.title = c[0];
    b.addEventListener("click", () => {
      $$(".swatch").forEach((x) => x.classList.remove("is-on"));
      b.classList.add("is-on");
      state.color = c;
      paint();
      const r = b.getBoundingClientRect();
      if (!calm) spawn(r.left + r.width / 2, r.top + r.height / 2, 8, 1.6);
    });
    sw.appendChild(b);
  });
  $$(".seg").forEach((seg) => {
    const group = seg.dataset.group;
    $$("button", seg).forEach((b) =>
      b.addEventListener("click", () => {
        const wasOn = b.classList.contains("is-on");
        $$("button", seg).forEach((x) => x.classList.remove("is-on"));
        if (group === "period" && wasOn) { booking.period = ""; renderBooking(); return; }
        b.classList.add("is-on");
        if (group === "period") { booking.period = b.dataset.v; renderBooking(); }
        else { state[group] = b.dataset.v; paint(); }
      })
    );
  });
  $$("#tryonSend, [data-wa-direct]").forEach((a) => { a.target = "_blank"; a.rel = "noopener"; });
  paint();

  /* ---------- agendamento ---------- */
  const booking = { services: new Set(), period: "" };
  const chips = $$("#svcChips button");
  const cards = $$(".service");
  const sync = () => {
    chips.forEach((c) => c.classList.toggle("is-on", booking.services.has(c.dataset.v)));
    cards.forEach((c) => c.classList.toggle("is-picked", booking.services.has(c.dataset.service)));
  };
  const toggleSvc = (v) => {
    if (booking.services.has(v)) booking.services.delete(v);
    else booking.services.add(v);
    sync();
    renderBooking();
    return booking.services.has(v);
  };
  chips.forEach((c) => c.addEventListener("click", () => toggleSvc(c.dataset.v)));
  cards.forEach((card) =>
    $(".service__pick", card).addEventListener("click", (e) => {
      const on = toggleSvc(card.dataset.service);
      say(on ? `“${card.dataset.service}” adicionado ao seu pedido ✨` : "Removido do pedido");
      if (on && !calm) spawn(e.clientX, e.clientY, 10, 2);
    })
  );
  const fName = $("#fName"), fNote = $("#fNote");
  const buildMsg = () => {
    const name = fName.value.trim();
    const list = [...booking.services];
    let m = `Oii Karina! 🥰${name ? ` Meu nome é ${name}.` : ""}\nVim pelo seu site e gostaria de agendar:`;
    m += list.length ? "\n" + list.map((s) => `• ${s}`).join("\n") : "\n• (vou escolher com você)";
    if (booking.period) m += `\nPeríodo: ${booking.period}`;
    if (fNote.value.trim()) m += `\nIdeia: ${fNote.value.trim()}`;
    m += "\nQuais horários você tem disponíveis?";
    return m;
  };
  const renderBooking = () => {
    const m = buildMsg();
    const p = $("#preview");
    p.textContent = m;
    p.style.animation = "none";
    void p.offsetWidth;
    p.style.animation = "";
    const b = $("#bookSend");
    b.href = waLink(m);
    b.target = "_blank";
    b.rel = "noopener";
  };
  [fName, fNote].forEach((i) => i.addEventListener("input", renderBooking));
  renderBooking();
})();

/* aviso de prévia */
(() => {
  const n = document.getElementById("previewNotice");
  const ok = document.getElementById("previewNoticeOk");
  if (!n || !ok) return;
  const close = () => { n.classList.add("is-hidden"); document.body.style.overflow = ""; };
  document.body.style.overflow = "hidden";
  ok.addEventListener("click", close);
  n.addEventListener("click", e => { if (e.target === n) close(); });
  document.addEventListener("keydown", e => { if (e.key === "Escape") close(); });
  ok.focus();
})();
