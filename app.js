/**
 * Public Website Runtime — Loads live Published (or Draft Preview) data from CMS API
 */
(() => {
  const Icons = {
    heart: (size = 18, filled = false) => `
      <svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="${filled ? "currentColor" : "none"}" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/>
      </svg>
    `,
    music: (size = 16) => `
      <svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/>
      </svg>
    `,
    mailOpen: (size = 18) => `
      <svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <path d="M21.2 8.4c.5.38.8.97.8 1.6v10a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V10a2 2 0 0 1 .8-1.6l8-6a2 2 0 0 1 2.4 0l8 6Z"/>
        <path d="m22 10-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 10"/>
      </svg>
    `,
    sparkles: (size = 16) => `
      <svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z"/>
      </svg>
    `,
    arrowRight: (size = 18) => `
      <svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <path d="M5 12h14"/><path d="m12 5 7 7-7 7"/>
      </svg>
    `,
    arrowLeft: (size = 16) => `
      <svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <path d="m12 19-7-7 7-7"/><path d="M19 12H5"/>
      </svg>
    `,
    rotateCcw: (size = 16) => `
      <svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/>
      </svg>
    `,
    check: (size = 16) => `
      <svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <path d="M20 6 9 17l-5-5"/>
      </svg>
    `,
    home: (size = 16) => `
      <svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/>
      </svg>
    `,
    motion: (size = 15) => `
      <svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <circle cx="12" cy="12" r="9"/><path d="M9 10v4"/><path d="M15 10v4"/>
      </svg>
    `,
    botanicalCorner: () => `
      <svg viewBox="0 0 180 180" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <path d="M14 156 C24 102, 56 58, 126 22" stroke="currentColor" stroke-width="1.2" stroke-linecap="round"/>
        <path d="M36 110 C18 100, 14 82, 26 70 C40 78, 44 94, 36 110 Z" fill="currentColor" fill-opacity="0.14" stroke="currentColor" stroke-width="1"/>
        <path d="M62 78 C78 86, 94 80, 102 66 C88 58, 70 62, 62 78 Z" fill="currentColor" fill-opacity="0.12" stroke="currentColor" stroke-width="1"/>
        <path d="M88 46 C74 36, 72 20, 84 12 C96 20, 98 34, 88 46 Z" fill="currentColor" fill-opacity="0.14" stroke="currentColor" stroke-width="1"/>
        <circle cx="132" cy="20" r="3.5" fill="currentColor" fill-opacity="0.45"/>
        <circle cx="114" cy="40" r="2.2" fill="currentColor" fill-opacity="0.35"/>
      </svg>
    `
  };

  function esc(str) {
    return String(str ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  let CMS = null;
  let ACTIVE_PAGES = [];

  const state = {
    currentPage: "welcome",
    visited: new Set(["welcome"]),
    revealedReasons: new Set(),
    memoriesView: "polaroid",
    lightboxIndex: 0,
    letterOpened: false,
    hugCount: 0,
    reduceMotion: window.matchMedia("(prefers-reduced-motion: reduce)").matches,
    quiz: { currentIndex: 0, score: 0, maxPoints: 0, correctCount: 0, selectedOption: null, completed: false }
  };

  // =========================================================================
  // Audio Controller (respects music_settings from CMS; opt-in only)
  // =========================================================================
  const AudioController = (() => {
    let isPlaying = false;
    let audioCtx = null;
    let timerId = null;
    let audioEl = null;
    let noteStep = 0;

    const melody = [
      349.23, 440.0, 523.25, 659.25, 523.25, 440.0,
      329.63, 440.0, 523.25, 587.33, 523.25, 440.0,
      293.66, 349.23, 440.0, 523.25, 440.0, 349.23,
      349.23, 440.0, 523.25, 440.0, 392.0, 349.23
    ];

    function playSoftNote(freq, vol) {
      if (!audioCtx || audioCtx.state !== "running") return;
      const now = audioCtx.currentTime;
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(freq, now);
      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.exponentialRampToValueAtTime(Math.max(0.01, vol * 0.12), now + 0.04);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 1.45);
      osc.connect(gain);
      gain.connect(audioCtx.destination);
      osc.start(now);
      osc.stop(now + 1.55);
    }

    function startSynth(vol) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return false;
      if (!audioCtx) audioCtx = new AC();
      if (audioCtx.state === "suspended") audioCtx.resume();
      noteStep = 0;
      playSoftNote(melody[noteStep], vol);
      noteStep = (noteStep + 1) % melody.length;
      timerId = window.setInterval(() => {
        playSoftNote(melody[noteStep], vol);
        noteStep = (noteStep + 1) % melody.length;
      }, 620);
      return true;
    }

    function stop() {
      if (timerId) { window.clearInterval(timerId); timerId = null; }
      if (audioEl) audioEl.pause();
      isPlaying = false;
    }

    function toggle() {
      const music = CMS?.music || {};
      if (!music.enabled) return false;
      if (isPlaying) { stop(); return false; }

      const vol = typeof music.volume === "number" ? music.volume : 0.45;
      if (music.source_type === "upload" && music.audio_url) {
        if (!audioEl || audioEl.dataset.src !== music.audio_url) {
          audioEl = new Audio(music.audio_url);
          audioEl.dataset.src = music.audio_url;
          audioEl.preload = "auto";
          audioEl.addEventListener("ended", () => {
            if (music.play_mode === "once") {
              isPlaying = false;
              updateAudioButtonUI(false);
            }
          });
        }
        audioEl.loop = music.play_mode !== "once";
        audioEl.volume = Math.min(1, Math.max(0.05, vol));
        const p = audioEl.play();
        if (p && typeof p.catch === "function") {
          p.catch((err) => {
            console.warn("Audio playback fallback:", err);
            startSynth(vol);
          });
        }
        isPlaying = true;
        return true;
      }

      isPlaying = startSynth(vol);
      return isPlaying;
    }

    return { toggle, stop };
  })();

  // =========================================================================
  // Visual Effects (Click Hearts & Hug Fireworks)
  // =========================================================================
  const Effects = (() => {
    let canvas = null;
    let ctx = null;
    let particles = [];
    let rafId = null;

    function isReduced() {
      return (
        state.reduceMotion ||
        CMS?.theme?.animation_enabled === false ||
        document.documentElement.classList.contains("reduce-motion") ||
        window.matchMedia("(prefers-reduced-motion: reduce)").matches
      );
    }

    function ensureCanvas() {
      if (!canvas) {
        canvas = document.getElementById("fx-canvas");
        if (canvas) {
          ctx = canvas.getContext("2d");
          const resize = () => {
            const dpr = Math.min(window.devicePixelRatio || 1, 2);
            canvas.width = window.innerWidth * dpr;
            canvas.height = window.innerHeight * dpr;
            if (ctx) ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
          };
          resize();
          window.addEventListener("resize", resize);
        }
      }
      return canvas && ctx;
    }

    function drawMiniHeart(c, x, y, size, rotation, color, alpha) {
      c.save();
      c.translate(x, y);
      c.rotate(rotation);
      c.globalAlpha = Math.max(0, alpha);
      c.fillStyle = color;
      c.beginPath();
      const s = size * 0.5;
      c.moveTo(0, s * 0.45);
      c.bezierCurveTo(s * 0.95, -s * 0.4, s * 1.5, s * 0.45, 0, s * 1.5);
      c.bezierCurveTo(-s * 1.5, s * 0.45, -s * 0.95, -s * 0.4, 0, s * 0.45);
      c.fill();
      c.restore();
    }

    function animate() {
      if (!ctx || !canvas) return;
      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
      particles = particles.filter((p) => p.alpha > 0.02);
      for (const p of particles) {
        p.x += p.vx;
        p.y += p.vy;
        p.vy += p.gravity;
        p.vx *= 0.985;
        p.rotation += p.vRot;
        p.alpha -= p.decay;
        if (p.kind === "heart") {
          drawMiniHeart(ctx, p.x, p.y, p.size, p.rotation, p.color, p.alpha);
        } else {
          ctx.save();
          ctx.globalAlpha = Math.max(0, p.alpha);
          ctx.fillStyle = p.color;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        }
      }
      if (particles.length > 0) rafId = window.requestAnimationFrame(animate);
      else { rafId = null; ctx.clearRect(0, 0, window.innerWidth, window.innerHeight); }
    }

    function spawnBurst(originX, originY, count = 24) {
      if (isReduced() || !ensureCanvas()) return;
      const primary = CMS?.theme?.primary_color || "#C98291";
      const accent = CMS?.theme?.accent_color || "#DDA6AE";
      const heart = CMS?.theme?.heart_color || "#C98291";
      const palette = [heart, primary, accent, "#D9A87E", "#F3EFE8"];
      for (let i = 0; i < count; i++) {
        const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.4;
        const speed = 2.4 + Math.random() * 5.2;
        const isHeart = i % 2 === 0;
        particles.push({
          kind: isHeart ? "heart" : "spark",
          x: originX, y: originY,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed - 1.5,
          gravity: isHeart ? 0.06 : 0.085,
          size: isHeart ? 8 + Math.random() * 8 : 2.2 + Math.random() * 2.5,
          rotation: Math.random() * Math.PI,
          vRot: (Math.random() - 0.5) * 0.08,
          color: palette[i % palette.length],
          alpha: 1,
          decay: 0.011 + Math.random() * 0.008
        });
      }
      if (!rafId) rafId = window.requestAnimationFrame(animate);
    }

    function launchHugCelebration() {
      if (isReduced()) return;
      const w = window.innerWidth;
      const h = window.innerHeight;
      spawnBurst(w * 0.5, h * 0.48, 38);
      window.setTimeout(() => spawnBurst(w * 0.28, h * 0.36, 26), 180);
      window.setTimeout(() => spawnBurst(w * 0.72, h * 0.36, 26), 340);
      window.setTimeout(() => spawnBurst(w * 0.5, h * 0.28, 30), 520);
    }

    function spawnClickHeart(x, y) {
      if (isReduced() || CMS?.theme?.click_hearts_enabled === false) return;
      const el = document.createElement("span");
      el.className = "click-heart";
      el.style.left = `${x}px`;
      el.style.top = `${y}px`;
      el.innerHTML = Icons.heart(14 + Math.floor(Math.random() * 8), true);
      document.body.appendChild(el);
      window.setTimeout(() => el.remove(), 980);
    }

    return { spawnClickHeart, spawnBurst, launchHugCelebration };
  })();

  // =========================================================================
  // Theme & Site Metadata Application
  // =========================================================================
  function applyThemeAndMeta() {
    const site = CMS.site || {};
    const theme = CMS.theme || {};
    const root = document.documentElement;

    if (site.site_title) document.title = site.site_title;
    const descMeta = document.querySelector('meta[name="description"]');
    if (descMeta && site.meta_description) descMeta.setAttribute("content", site.meta_description);

    root.style.setProperty("--warm-white", theme.bg_color || "#FAF9F6");
    root.style.setProperty("--cream", theme.surface_color || "#F3EFE8");
    root.style.setProperty("--charcoal", theme.text_color || "#333333");
    root.style.setProperty("--soft-rose", theme.primary_color || "#C98291");
    root.style.setProperty("--dusty-pink", theme.accent_color || "#DDA6AE");
    root.style.setProperty("--heart-color", theme.heart_color || theme.primary_color || "#C98291");
    root.style.setProperty("--font-scale", String(theme.font_scale || 1));

    const fontMap = {
      sans: 'var(--font-sans)',
      serif: 'var(--font-serif)',
      rounded: '"Quicksand", "Sukhumvit Set", "Noto Sans Thai", sans-serif'
    };
    root.style.setProperty("--font-active", fontMap[theme.font_family] || "var(--font-sans)");

    const speedMap = { slow: "1.45", normal: "1", fast: "0.65" };
    root.style.setProperty("--anim-speed-factor", speedMap[theme.animation_speed] || "1");

    const btnRadiusMap = { pill: "999px", rounded: "14px", outline: "999px" };
    root.style.setProperty("--btn-radius", btnRadiusMap[theme.button_style] || "999px");
    root.setAttribute("data-card-style", theme.card_style || "soft");
    root.setAttribute("data-btn-style", theme.button_style || "pill");

    const bgLayer = document.getElementById("bg-image-layer");
    if (bgLayer) {
      if (theme.bg_image_url) {
        bgLayer.style.backgroundImage = `url("${theme.bg_image_url}")`;
        bgLayer.classList.add("has-bg");
      } else {
        bgLayer.classList.remove("has-bg");
      }
    }

    const tl = document.getElementById("corner-tl");
    const br = document.getElementById("corner-br");
    const hideDecor = theme.decor_style === "none";
    [tl, br].forEach((el) => el && el.classList.toggle("is-hidden", hideDecor));

    if (theme.animation_enabled === false) {
      state.reduceMotion = true;
    }
    applyReduceMotionClass();

    const musicBtn = document.getElementById("music-toggle-btn");
    if (musicBtn) {
      musicBtn.classList.toggle("is-hidden", CMS.music?.enabled === false);
      updateAudioButtonUI(false);
    }
  }

  function isReducedMotion() {
    return (
      state.reduceMotion ||
      CMS?.theme?.animation_enabled === false ||
      document.documentElement.classList.contains("reduce-motion") ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    );
  }

  function applyReduceMotionClass() {
    document.documentElement.classList.toggle("reduce-motion", state.reduceMotion);
    const btn = document.getElementById("motion-toggle-btn");
    if (btn) {
      btn.classList.toggle("is-active", state.reduceMotion);
      btn.setAttribute("aria-pressed", String(state.reduceMotion));
      const label = btn.querySelector(".pill-btn__label");
      if (label) label.textContent = state.reduceMotion ? "โหมดนิ่ง" : "ลดการเคลื่อนไหว";
    }
  }

  function updateAudioButtonUI(playing) {
    const btn = document.getElementById("music-toggle-btn");
    if (!btn) return;
    const m = CMS?.music || {};
    btn.classList.toggle("is-active", playing);
    btn.setAttribute("aria-pressed", String(playing));
    const iconSlot = btn.querySelector(".music-icon-slot");
    const labelSlot = btn.querySelector(".pill-btn__label");
    if (iconSlot) {
      iconSlot.innerHTML = playing
        ? `<span class="music-bars" aria-hidden="true"><span></span><span></span><span></span></span>`
        : Icons.music(15);
    }
    if (labelSlot) labelSlot.textContent = playing ? (m.label_on || "กำลังเล่นเพลงเบา ๆ") : (m.label_off || "เปิดเพลงคลอ");
  }

  // =========================================================================
  // Lightbox for Our Memories
  // =========================================================================
  function openLightbox(index) {
    const memories = CMS.memories || [];
    if (!memories.length) return;
    state.lightboxIndex = (index + memories.length) % memories.length;
    const item = memories[state.lightboxIndex];
    const lb = document.getElementById("lightbox");
    document.getElementById("lightbox-img").src = item.image_url;
    document.getElementById("lightbox-img").alt = item.caption || "ความทรงจำของเรา";
    document.getElementById("lightbox-caption").textContent = item.caption || "";
    document.getElementById("lightbox-date").textContent = item.date_label || "";
    lb.hidden = false;
  }

  function closeLightbox() {
    const lb = document.getElementById("lightbox");
    if (lb) lb.hidden = true;
  }

  // =========================================================================
  // Page Renderers
  // =========================================================================
  const Pages = {
    welcome(container) {
      const data = CMS.pages.welcome;
      const emoji = data.emoji || "💌";
      container.innerHTML = `
        <section class="welcome-section" aria-label="หน้าต้อนรับ">
          <span class="eyebrow">${esc(data.tag)}</span>
          <h1 class="welcome-title">${esc(data.title)}</h1>
          <p class="welcome-subtitle">${esc(data.subtitle)}</p>

          <div class="envelope-stage" id="welcome-envelope" role="button" tabindex="0" aria-label="เปิดซองจดหมายเพื่ออ่านข้อความ">
            <div class="envelope-body"></div>
            <div class="envelope-card-preview">
              <span class="envelope-card-preview__mini">ถึง ${esc(CMS.site.recipient_name || "อ้วน")}</span>
              <div class="envelope-card-preview__line"></div>
              <span style="font-size: 1.3rem;">${esc(emoji)}</span>
            </div>
            <div class="envelope-pocket"></div>
            <div class="envelope-flap"></div>
            <div class="wax-seal" aria-hidden="true">${Icons.heart(22, true)}</div>
          </div>

          <p class="welcome-hint">${esc(data.envelopeHint)}</p>
          <button type="button" class="btn-primary" id="welcome-open-btn">
            <span>${esc(data.buttonText)}</span>
          </button>
          <p class="welcome-hint" style="margin-top: 6px; opacity: 0.78;">${esc(data.footerNote)}</p>
        </section>
      `;

      const envelope = container.querySelector("#welcome-envelope");
      const openBtn = container.querySelector("#welcome-open-btn");
      let opening = false;
      const triggerOpen = () => {
        if (opening) return;
        opening = true;
        envelope.classList.add("is-opening");
        openBtn.disabled = true;
        window.setTimeout(() => goTo("message"), isReducedMotion() ? 180 : 850);
      };
      envelope.addEventListener("click", triggerOpen);
      envelope.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") { e.preventDefault(); triggerOpen(); }
      });
      openBtn.addEventListener("click", triggerOpen);
    },

    message(container) {
      const data = CMS.pages.message;
      const memories = CMS.memories || [];
      const cover = memories.find((m) => m.is_cover) || memories[0];

      container.innerHTML = `
        <section class="message-section" aria-label="ข้อความบอกรัก">
          <div class="hero-love-card theme-surface-card">
            <span class="eyebrow">${esc(data.eyebrow)}</span>
            <div class="orbit-hearts">
              <span class="orbit-heart orbit-heart--1">${Icons.heart(16, true)}</span>
              <span class="orbit-heart orbit-heart--2">${Icons.heart(14, true)}</span>
              <span class="orbit-heart orbit-heart--3">${Icons.heart(13, true)}</span>
              <span class="orbit-heart orbit-heart--4">${Icons.heart(15, true)}</span>
              <h1 class="main-love-headline">${esc(data.headline)}</h1>
            </div>
            <div class="hairline-divider"></div>
            <p class="main-love-body">${esc(data.body)}</p>
            ${
              cover
                ? `
                  <figure class="polaroid-frame">
                    <div class="polaroid-frame__img-wrap">
                      <img
                        class="polaroid-frame__img"
                        src="${esc(cover.image_url)}"
                        alt="${esc(cover.caption)}"
                        style="object-position: ${cover.crop_x ?? 50}% ${cover.crop_y ?? 50}%; transform: scale(${cover.crop_zoom ?? 1});"
                      />
                    </div>
                    <figcaption class="polaroid-frame__meta">
                      <span class="polaroid-frame__caption">${esc(cover.caption)}</span>
                      <span class="polaroid-frame__date">${esc(cover.date_label)}</span>
                    </figcaption>
                  </figure>
                `
                : ""
            }
          </div>
          <div class="section-actions">
            <button type="button" class="btn-primary" id="message-next-btn">
              <span>${esc(data.nextButton)}</span>
              ${Icons.arrowRight(18)}
            </button>
          </div>
        </section>
      `;

      container.querySelector("#message-next-btn").addEventListener("click", () => goTo("reasons"));
    },

    reasons(container) {
      const header = CMS.pages.reasons_header;
      const cards = CMS.reasons || [];
      const revealed = state.revealedReasons;
      const total = cards.length;

      container.innerHTML = `
        <section class="reasons-section" aria-label="เหตุผลที่รัก">
          <span class="eyebrow">${esc(header.eyebrow)}</span>
          <h2 class="section-title">${esc(header.title)}</h2>
          <p class="section-subtitle">${esc(header.subtitle)}</p>

          <div class="reasons-progress">
            ${Icons.heart(15, true)}
            <span>เปิดอ่านแล้ว <strong id="reasons-count">${revealed.size}</strong> / ${total} ใบ</span>
          </div>

          <div class="reasons-grid">
            ${cards
              .map((card, idx) => {
                const isRevealed = revealed.has(idx);
                return `
                  <button type="button" class="reason-card ${isRevealed ? "is-revealed" : ""}" data-index="${idx}" aria-expanded="${isRevealed}">
                    <div class="reason-card__top">
                      <span class="reason-card__num">${esc(card.number_label || String(idx + 1).padStart(2, "0"))} ${esc(card.emoji || "")}</span>
                      <span class="reason-card__badge">${isRevealed ? `${Icons.heart(13, true)} เปิดแล้ว` : "แตะเพื่อเปิด"}</span>
                    </div>
                    <div class="reason-card__closed">
                      <p class="reason-card__prompt">${esc(card.prompt)}</p>
                      <span class="reason-card__tap">กดอ่านความรู้สึกตรงนี้</span>
                    </div>
                    <div class="reason-card__open">
                      <p class="reason-card__text">${esc(card.text)}</p>
                      <p class="reason-card__note">${esc(card.note)}</p>
                    </div>
                  </button>
                `;
              })
              .join("")}
          </div>

          <div class="section-actions">
            ${
              revealed.size < total
                ? `<button type="button" class="btn-secondary" id="reasons-reveal-all">${Icons.sparkles(16)}<span>${esc(header.revealAllText)}</span></button>`
                : ""
            }
            <button type="button" class="btn-primary" id="reasons-next-btn">
              <span>${esc(header.nextButton)}</span>
              ${Icons.arrowRight(18)}
            </button>
          </div>
        </section>
      `;

      const updateCount = () => {
        const el = container.querySelector("#reasons-count");
        if (el) el.textContent = String(revealed.size);
        if (revealed.size >= total) {
          const btn = container.querySelector("#reasons-reveal-all");
          if (btn) btn.style.display = "none";
        }
      };

      container.querySelectorAll(".reason-card").forEach((cardEl) => {
        cardEl.addEventListener("click", (e) => {
          const idx = Number(cardEl.dataset.index);
          if (!revealed.has(idx)) {
            revealed.add(idx);
            cardEl.classList.add("is-revealed");
            cardEl.setAttribute("aria-expanded", "true");
            const badge = cardEl.querySelector(".reason-card__badge");
            if (badge) badge.innerHTML = `${Icons.heart(13, true)} เปิดแล้ว`;
            const rect = cardEl.getBoundingClientRect();
            Effects.spawnClickHeart(e.clientX || rect.left + rect.width / 2, e.clientY || rect.top + rect.height / 2);
            updateCount();
          }
        });
      });

      const revealAllBtn = container.querySelector("#reasons-reveal-all");
      if (revealAllBtn) {
        revealAllBtn.addEventListener("click", () => {
          container.querySelectorAll(".reason-card").forEach((cardEl) => {
            const idx = Number(cardEl.dataset.index);
            revealed.add(idx);
            cardEl.classList.add("is-revealed");
            cardEl.setAttribute("aria-expanded", "true");
            const badge = cardEl.querySelector(".reason-card__badge");
            if (badge) badge.innerHTML = `${Icons.heart(13, true)} เปิดแล้ว`;
          });
          updateCount();
        });
      }

      container.querySelector("#reasons-next-btn").addEventListener("click", () => goTo("memories"));
    },

    memories(container) {
      const header = CMS.pages.memories_header;
      const items = CMS.memories || [];
      const mode = state.memoriesView;

      function renderMemories() {
        container.innerHTML = `
          <section class="memories-section" aria-label="ความทรงจำของเรา">
            <span class="eyebrow">${esc(header.eyebrow)}</span>
            <h2 class="section-title">${esc(header.title)}</h2>
            <p class="section-subtitle">${esc(header.subtitle)}</p>

            <div class="view-mode-switch" role="tablist" aria-label="รูปแบบการแสดงอัลบั้ม">
              <button type="button" class="view-mode-btn ${mode === "polaroid" ? "is-active" : ""}" data-mode="polaroid">โพลารอยด์</button>
              <button type="button" class="view-mode-btn ${mode === "gallery" ? "is-active" : ""}" data-mode="gallery">แกลเลอรี</button>
            </div>

            ${
              items.length === 0
                ? `<div class="memories-empty"><p>${esc(header.emptyText)}</p></div>`
                : `
                  <div class="memories-grid">
                    ${items
                      .map(
                        (m, idx) => `
                          <button type="button" class="memory-card memory-card--${mode}" data-mem-index="${idx}">
                            <div class="memory-card__media">
                              <img
                                class="memory-card__img"
                                src="${esc(m.image_url)}"
                                alt="${esc(m.caption || "ความทรงจำ")}"
                                style="object-position: ${m.crop_x ?? 50}% ${m.crop_y ?? 50}%; transform: scale(${m.crop_zoom ?? 1});"
                                loading="lazy"
                              />
                              ${m.is_cover ? `<span class="memory-cover-badge">ภาพปก ❤️</span>` : ""}
                            </div>
                            <div class="memory-card__info">
                              <span class="memory-card__caption">${esc(m.caption || "")}</span>
                              ${m.date_label ? `<span class="memory-card__date">${esc(m.date_label)}</span>` : ""}
                            </div>
                          </button>
                        `
                      )
                      .join("")}
                  </div>
                `
            }

            <div class="section-actions">
              <button type="button" class="btn-primary" id="memories-next-btn">
                <span>${esc(header.nextButton)}</span>
                ${Icons.arrowRight(18)}
              </button>
            </div>
          </section>
        `;

        container.querySelectorAll(".view-mode-btn").forEach((btn) => {
          btn.addEventListener("click", () => {
            state.memoriesView = btn.dataset.mode;
            Pages.memories(container);
          });
        });

        container.querySelectorAll(".memory-card").forEach((card) => {
          card.addEventListener("click", () => openLightbox(Number(card.dataset.memIndex)));
        });

        container.querySelector("#memories-next-btn").addEventListener("click", () => {
          const nextId = CMS.pages.quiz_header?.enabled === false ? "letter" : "quiz";
          goTo(nextId);
        });
      }

      renderMemories();
    },

    quiz(container) {
      const header = CMS.pages.quiz_header;
      const questions = CMS.quiz_questions || [];
      const qState = state.quiz;
      const total = questions.length;
      const maxPoints = questions.reduce((sum, q) => sum + (Number(q.points) || 1), 0);

      if (total === 0) {
        container.innerHTML = `
          <section class="quiz-section">
            <h2 class="section-title">${esc(header.title)}</h2>
            <div class="quiz-card theme-surface-card quiz-result">
              <div class="quiz-result__always">${esc(header.finalAlwaysMessage)}</div>
              <div class="section-actions">
                <button type="button" class="btn-primary" id="quiz-to-letter-btn"><span>${esc(header.nextPageButton)}</span>${Icons.arrowRight(18)}</button>
              </div>
            </div>
          </section>
        `;
        container.querySelector("#quiz-to-letter-btn").addEventListener("click", () => goTo("letter"));
        return;
      }

      function renderQuizView() {
        if (qState.completed) {
          container.innerHTML = `
            <section class="quiz-section" aria-label="ผลลัพธ์เกมถามตอบ">
              <span class="eyebrow">${esc(header.eyebrow)}</span>
              <h2 class="section-title">${esc(header.title)}</h2>
              <div class="quiz-card theme-surface-card quiz-result">
                <div class="quiz-result__score-ring">
                  <span class="quiz-result__score-num">${qState.score}/${maxPoints}</span>
                  <span class="quiz-result__score-total">คะแนนสะสม</span>
                </div>
                <p class="quiz-result__headline">อ้วนตอบถูก ${qState.correctCount} จากทั้งหมด ${total} ข้อ (${qState.score} คะแนน) 💗</p>
                <div class="quiz-result__always">${esc(header.finalAlwaysMessage)}</div>
                <div class="section-actions">
                  <button type="button" class="btn-secondary" id="quiz-replay-btn">${Icons.rotateCcw(16)}<span>${esc(header.replayButton)}</span></button>
                  <button type="button" class="btn-primary" id="quiz-to-letter-btn"><span>${esc(header.nextPageButton)}</span>${Icons.arrowRight(18)}</button>
                </div>
              </div>
            </section>
          `;
          container.querySelector("#quiz-replay-btn").addEventListener("click", () => {
            qState.currentIndex = 0; qState.score = 0; qState.correctCount = 0;
            qState.selectedOption = null; qState.completed = false;
            renderQuizView();
          });
          container.querySelector("#quiz-to-letter-btn").addEventListener("click", () => goTo("letter"));
          return;
        }

        const q = questions[qState.currentIndex];
        const answered = qState.selectedOption !== null;
        const correctList = Array.isArray(q.correct_indices) ? q.correct_indices : [0];
        const isCorrect = answered && correctList.includes(qState.selectedOption);
        const pct = ((qState.currentIndex + (answered ? 1 : 0)) / total) * 100;

        container.innerHTML = `
          <section class="quiz-section" aria-label="เกมถามตอบความรัก">
            <span class="eyebrow">${esc(header.eyebrow)}</span>
            <h2 class="section-title">${esc(header.title)}</h2>
            <p class="section-subtitle">${esc(header.subtitle)}</p>

            <div class="quiz-card theme-surface-card">
              <div class="quiz-header">
                <span class="quiz-step-label">ข้อที่ ${qState.currentIndex + 1} / ${total} ${esc(q.emoji || "💗")}</span>
                <span class="quiz-score-pill">คะแนนสะสม: <strong>${qState.score}</strong></span>
              </div>
              <div class="quiz-progress-track" aria-hidden="true">
                <div class="quiz-progress-fill" style="width: ${pct}%"></div>
              </div>
              <h3 class="quiz-question">${esc(q.question)}</h3>
              <div class="quiz-options">
                ${(q.options || [])
                  .map((opt, idx) => {
                    let cls = "quiz-option";
                    let iconHtml = "";
                    if (answered) {
                      const sel = qState.selectedOption === idx;
                      const cor = correctList.includes(idx);
                      if (sel && cor) { cls += " is-selected-correct"; iconHtml = `<span style="color: var(--soft-rose);">${Icons.heart(16, true)}</span>`; }
                      else if (sel && !cor) { cls += " is-selected-wrong"; iconHtml = `<span style="color: var(--charcoal-muted);">✿</span>`; }
                      else if (cor) { cls += " is-correct-hint"; iconHtml = `<span style="color: var(--soft-rose);">${Icons.check(16)}</span>`; }
                    }
                    return `<button type="button" class="${cls}" data-opt="${idx}" ${answered ? "disabled" : ""}><span>${esc(opt)}</span>${iconHtml}</button>`;
                  })
                  .join("")}
              </div>
              ${
                answered
                  ? `
                    <div class="quiz-feedback" role="status">${esc(isCorrect ? q.correct_reply : q.wrong_reply)}</div>
                    <div class="quiz-card-footer">
                      <button type="button" class="btn-primary" id="quiz-next-btn">
                        <span>${esc(qState.currentIndex + 1 < total ? header.nextQuestionButton : header.seeResultButton)}</span>
                        ${Icons.arrowRight(18)}
                      </button>
                    </div>
                  `
                  : ""
              }
            </div>
          </section>
        `;

        if (!answered) {
          container.querySelectorAll(".quiz-option").forEach((btn) => {
            btn.addEventListener("click", (e) => {
              const idx = Number(btn.dataset.opt);
              qState.selectedOption = idx;
              if (correctList.includes(idx)) {
                qState.score += Number(q.points) || 1;
                qState.correctCount += 1;
                Effects.spawnBurst(e.clientX || window.innerWidth / 2, e.clientY || window.innerHeight / 2, 14);
              } else {
                Effects.spawnClickHeart(e.clientX || window.innerWidth / 2, e.clientY || window.innerHeight / 2);
              }
              renderQuizView();
            });
          });
        } else {
          container.querySelector("#quiz-next-btn").addEventListener("click", () => {
            if (qState.currentIndex + 1 < total) {
              qState.currentIndex += 1;
              qState.selectedOption = null;
            } else {
              qState.completed = true;
              Effects.launchHugCelebration();
            }
            renderQuizView();
          });
        }
      }

      renderQuizView();
    },

    letter(container) {
      const data = CMS.love_letter;

      function renderLetterView() {
        if (!state.letterOpened) {
          container.innerHTML = `
            <section class="letter-section" aria-label="จดหมายถึงอ้วน">
              <span class="eyebrow">Handwritten Note ${esc(data.emoji || "")}</span>
              <h2 class="section-title">${esc(data.title)}</h2>
              <div class="letter-sealed-box theme-surface-card" id="letter-unseal-box" role="button" tabindex="0">
                <div class="letter-seal-btn" aria-hidden="true">${Icons.heart(26, true)}</div>
                <p style="margin: 0 0 18px; font-size: 1.05rem; color: var(--charcoal-soft);">${esc(data.open_prompt)}</p>
                <button type="button" class="btn-primary" id="letter-open-btn">${Icons.mailOpen(18)}<span>${esc(data.open_button)}</span></button>
              </div>
            </section>
          `;
          const openIt = (e) => {
            state.letterOpened = true;
            Effects.spawnBurst(e.clientX || window.innerWidth / 2, e.clientY || window.innerHeight / 2, 18);
            renderLetterView();
          };
          container.querySelector("#letter-unseal-box").addEventListener("click", openIt);
          container.querySelector("#letter-open-btn").addEventListener("click", (e) => { e.stopPropagation(); openIt(e); });
          return;
        }

        const paperClass = `letter-paper letter-paper--${data.paper_style || "lined-cream"} letter-paper--${data.font_style || "sans"}`;
        container.innerHTML = `
          <section class="letter-section" aria-label="เนื้อหาจดหมาย">
            <span class="eyebrow">Handwritten Note ${esc(data.emoji || "")}</span>
            <h2 class="section-title">${esc(data.title)}</h2>
            <article class="${paperClass}">
              <p class="letter-paper__salutation">${esc(data.salutation)}</p>
              ${(data.paragraphs || [])
                .map((p, idx) => `<p class="letter-paper__p ${idx === data.paragraphs.length - 1 ? "letter-paper__p--highlight" : ""}">${esc(p)}</p>`)
                .join("")}
              <p class="letter-paper__signature">${esc(data.signature)}</p>
            </article>
            ${
              data.image_url
                ? `
                  <figure class="polaroid-frame" style="transform: rotate(1deg); margin-top: 26px;">
                    <div class="polaroid-frame__img-wrap">
                      <img class="polaroid-frame__img" src="${esc(data.image_url)}" alt="ภาพประกอบจดหมาย" loading="lazy" />
                    </div>
                  </figure>
                `
                : ""
            }
            <div class="section-actions">
              <button type="button" class="btn-primary" id="letter-next-btn">
                <span>${esc(data.next_button)}</span>
                ${Icons.arrowRight(18)}
              </button>
            </div>
          </section>
        `;
        container.querySelector("#letter-next-btn").addEventListener("click", () => goTo("surprise"));
      }

      renderLetterView();
    },

    surprise(container) {
      const data = CMS.pages.surprise;
      const densityMap = { low: 7, medium: 14, high: 24 };
      const count = densityMap[CMS.theme?.hearts_density] || 14;
      const floatingHearts = Array.from({ length: count }, (_, i) => {
        const left = 5 + ((i * 7.1) % 90);
        const duration = 8 + (i % 5) * 2.1;
        const delay = (i % 6) * 1.1;
        const size = 12 + (i % 4) * 4;
        return `<span class="rising-heart" style="left: ${left}%; animation-duration: ${duration}s; animation-delay: -${delay}s;">${Icons.heart(size, true)}</span>`;
      }).join("");

      function renderView() {
        const hugs = state.hugCount;
        const feedback = hugs === 1 ? data.hugFeedbackFirst : `ได้รับกอดแล้ว ${hugs} ครั้ง 💗`;

        container.innerHTML = `
          <div class="rising-hearts-layer" aria-hidden="true">${floatingHearts}</div>
          <section class="surprise-section" aria-label="ฉากปิดท้าย">
            <div class="surprise-card theme-surface-card">
              <span class="eyebrow">${esc(data.eyebrow)}</span>
              <div class="orbit-hearts">
                <span class="orbit-heart orbit-heart--1">${Icons.heart(16, true)}</span>
                <span class="orbit-heart orbit-heart--2">${Icons.heart(14, true)}</span>
                <span class="orbit-heart orbit-heart--3">${Icons.heart(13, true)}</span>
                <span class="orbit-heart orbit-heart--4">${Icons.heart(15, true)}</span>
                <h1 class="main-love-headline">${esc(data.headline)}</h1>
              </div>
              <p class="surprise-subtitle">${esc(data.subtitle)}</p>
              <div class="hairline-divider"></div>
              <div>
                <button type="button" class="btn-primary" id="hug-btn">
                  <span>${esc(hugs > 0 ? data.hugButtonAgain : data.hugButton)}</span>
                </button>
              </div>
              ${hugs > 0 ? `<div class="hug-feedback" role="status" aria-live="polite">${esc(feedback)}</div>` : ""}
              <div class="section-actions">
                <button type="button" class="btn-secondary" id="back-home-btn">
                  ${Icons.home(16)}
                  <span>${esc(data.backHomeButton)}</span>
                </button>
              </div>
            </div>
          </section>
        `;

        container.querySelector("#hug-btn").addEventListener("click", () => {
          state.hugCount += 1;
          renderView();
          Effects.launchHugCelebration();
        });
        container.querySelector("#back-home-btn").addEventListener("click", () => goTo("welcome"));
      }

      renderView();
    }
  };

  // =========================================================================
  // Navigation & Lifecycle
  // =========================================================================
  let isTransitioning = false;

  function computeActivePages() {
    const base = [
      { id: "welcome", label: "หน้าแรก" },
      { id: "message", label: "ความรู้สึก" },
      { id: "reasons", label: "เหตุผลที่รัก" },
      { id: "memories", label: "ความทรงจำ" }
    ];
    if (CMS.pages.quiz_header?.enabled !== false) {
      base.push({ id: "quiz", label: "ทายใจ" });
    }
    base.push({ id: "letter", label: "จดหมาย" });
    base.push({ id: "surprise", label: "กอดสุดท้าย" });
    return base.map((p, idx) => ({ ...p, shortLabel: String(idx + 1).padStart(2, "0") }));
  }

  function renderNavigation() {
    const stepNav = document.getElementById("step-nav");
    const currentIdx = ACTIVE_PAGES.findIndex((p) => p.id === state.currentPage);

    if (stepNav) {
      stepNav.innerHTML = ACTIVE_PAGES
        .map((p) => {
          const cur = p.id === state.currentPage;
          const vis = state.visited.has(p.id);
          return `<button type="button" class="step-dot ${cur ? "is-current" : ""} ${vis ? "is-visited" : ""}" data-page="${p.id}" title="${p.label}" aria-label="ไปยังหน้า ${p.label}"></button>`;
        })
        .join("");
      stepNav.querySelectorAll(".step-dot").forEach((dot) => {
        dot.addEventListener("click", () => goTo(dot.dataset.page));
      });
    }

    const prevBtn = document.getElementById("nav-prev-btn");
    const nextBtn = document.getElementById("nav-next-btn");
    const counter = document.getElementById("nav-counter");
    if (prevBtn) prevBtn.disabled = currentIdx <= 0;
    if (nextBtn) nextBtn.disabled = currentIdx >= ACTIVE_PAGES.length - 1;
    if (counter) {
      const curObj = ACTIVE_PAGES[currentIdx] || ACTIVE_PAGES[0];
      counter.textContent = `${curObj.shortLabel} / ${String(ACTIVE_PAGES.length).padStart(2, "0")}`;
    }
  }

  function mountCurrentPage() {
    const stage = document.getElementById("page-stage");
    const renderer = Pages[state.currentPage];
    if (!stage || !renderer) return;
    const view = document.createElement("div");
    view.className = "page-view";
    stage.innerHTML = "";
    stage.appendChild(view);
    renderer(view);
    renderNavigation();
    window.scrollTo({ top: 0, behavior: isReducedMotion() ? "auto" : "smooth" });
  }

  function goTo(pageId) {
    if (isTransitioning || pageId === state.currentPage || !Pages[pageId]) return;
    const stage = document.getElementById("page-stage");
    const currentView = stage?.querySelector(".page-view");
    state.visited.add(pageId);

    if (!currentView || isReducedMotion()) {
      state.currentPage = pageId;
      mountCurrentPage();
      return;
    }

    isTransitioning = true;
    currentView.classList.add("is-exiting");
    window.setTimeout(() => {
      state.currentPage = pageId;
      mountCurrentPage();
      isTransitioning = false;
    }, 240);
  }

  function stepBy(delta) {
    const idx = ACTIVE_PAGES.findIndex((p) => p.id === state.currentPage) + delta;
    if (idx >= 0 && idx < ACTIVE_PAGES.length) goTo(ACTIVE_PAGES[idx].id);
  }

  async function init() {
    document.getElementById("corner-tl").innerHTML = Icons.botanicalCorner();
    document.getElementById("corner-br").innerHTML = Icons.botanicalCorner();
    document.getElementById("preloader-heart").innerHTML = Icons.heart(34, true);
    document.getElementById("nav-prev-icon").innerHTML = Icons.arrowLeft(15);
    document.getElementById("nav-next-icon").innerHTML = Icons.arrowRight(15);
    document.getElementById("motion-icon").innerHTML = Icons.motion(15);

    const params = new URLSearchParams(window.location.search);
    const isPreview = params.get("preview") === "draft";
    const apiUrl = isPreview ? "/api/public/content?preview=draft" : "/api/public/content";

    try {
      if (!isPreview && window.__LOVE_CMS_DATA__) {
        CMS = window.__LOVE_CMS_DATA__;
      } else {
        const resp = await fetch(apiUrl, { cache: "no-store" });
        if (!resp.ok) {
          const err = await resp.json().catch(() => ({}));
          throw new Error(err.error || "ไม่สามารถโหลดข้อมูลเว็บไซต์ได้");
        }
        const json = await resp.json();
        CMS = json.data;
      }
      if (isPreview) {
        const banner = document.getElementById("preview-banner");
        if (banner) banner.hidden = false;
      }
    } catch (err) {
      document.getElementById("preloader")?.classList.add("is-hidden");
      document.getElementById("page-stage").innerHTML = `
        <div class="theme-surface-card" style="padding: 36px; text-align: center;">
          <h2>เกิดข้อผิดพลาดในการโหลดหน้าเว็บ</h2>
          <p style="color: var(--charcoal-soft);">${esc(err.message)}</p>
          <a href="/admin" class="btn-primary" style="text-decoration: none; margin-top: 12px;">ไปหน้า Admin</a>
        </div>
      `;
      return;
    }

    ACTIVE_PAGES = computeActivePages();
    applyThemeAndMeta();

    document.getElementById("nav-prev-btn")?.addEventListener("click", () => stepBy(-1));
    document.getElementById("nav-next-btn")?.addEventListener("click", () => stepBy(1));
    document.getElementById("music-toggle-btn")?.addEventListener("click", () => {
      updateAudioButtonUI(AudioController.toggle());
    });
    document.getElementById("motion-toggle-btn")?.addEventListener("click", () => {
      state.reduceMotion = !state.reduceMotion;
      applyReduceMotionClass();
    });

    // Lightbox wiring
    document.getElementById("lightbox-close")?.addEventListener("click", closeLightbox);
    document.getElementById("lightbox-prev")?.addEventListener("click", () => openLightbox(state.lightboxIndex - 1));
    document.getElementById("lightbox-next")?.addEventListener("click", () => openLightbox(state.lightboxIndex + 1));
    document.getElementById("lightbox")?.addEventListener("click", (e) => {
      if (e.target.id === "lightbox") closeLightbox();
    });
    document.addEventListener("keydown", (e) => {
      const lb = document.getElementById("lightbox");
      if (lb && !lb.hidden) {
        if (e.key === "Escape") closeLightbox();
        if (e.key === "ArrowLeft") openLightbox(state.lightboxIndex - 1);
        if (e.key === "ArrowRight") openLightbox(state.lightboxIndex + 1);
      }
    });

    document.addEventListener("pointerdown", (e) => {
      if (e.target.closest(".topbar, .bottom-nav, .lightbox")) return;
      Effects.spawnClickHeart(e.clientX, e.clientY);
    });

    mountCurrentPage();
    window.setTimeout(() => {
      document.getElementById("preloader")?.classList.add("is-hidden");
    }, isReducedMotion() ? 180 : 850);
  }

  document.addEventListener("DOMContentLoaded", init);
})();
