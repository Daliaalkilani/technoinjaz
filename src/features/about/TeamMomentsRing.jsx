'use client';

import React, { useEffect, useRef } from 'react';
import { useThemeLanguage } from '@/context/ThemeLanguageContext';
import './TeamMomentsRing.css';

export default function TeamMomentsRing({ onScrollDown = undefined } = {}) {
  const { lang, theme } = useThemeLanguage();
  const isLight = theme === 'light';
  const canvasRef = useRef(null);

  useEffect(() => {
    const cv = canvasRef.current;
    if (!cv) return;
    const ctx = cv.getContext('2d');

    let animId;
    let isMounted = true;

    /* إحداثيات التصميم */
    const DW = 2962;
    const DH = 2160;
    const DASP = DW / DH;

    const RING = {
      cx: 1484,
      cy: 1080,
      a: 920,
      ratio: 0.492,
      axis: 25.5,
      n: 12,
      tile: 460,
      radius: 0.22,
      dist: 13,
      phase: 93
    };

    const DUR = 15.015;
    const TS = 512;

    /* إعداد الهندسة الفضائية للحلقة */
    const ax = (RING.axis * Math.PI) / 180;
    const cf = RING.ratio;
    const sf = Math.sqrt(1 - cf * cf);
    const U = [Math.cos(ax), Math.sin(ax), 0];
    const V = [-Math.sin(ax) * cf, Math.cos(ax) * cf, sf];
    const AXIS = [
      U[1] * V[2] - U[2] * V[1],
      U[2] * V[0] - U[0] * V[2],
      U[0] * V[1] - U[1] * V[0]
    ];

    function mkc(w, h) {
      const c = document.createElement('canvas');
      c.width = w;
      c.height = h;
      return c;
    }

    /* نسيج التحبب السينمائي */
    const grainTile = (() => {
      const c = mkc(160, 160);
      const x = c.getContext('2d');
      const d = x.createImageData(160, 160);
      let s = 0x51f3;
      const rng = () => {
        s ^= s << 13;
        s >>>= 0;
        s ^= s >>> 17;
        s ^= s << 5;
        s >>>= 0;
        return s / 4294967296;
      };
      for (let i = 0; i < d.data.length; i += 4) {
        const v = 128 + (rng() - 0.5) * 116;
        d.data[i] = d.data[i + 1] = d.data[i + 2] = v;
        d.data[i + 3] = 255;
      }
      x.putImageData(d, 0, 0);
      return c;
    })();

    /* مسار المستطيل المنحني للبطاقة */
    function roundRectPath(x, w, h, r) {
      x.beginPath();
      x.moveTo(-w / 2 + r, -h / 2);
      x.lineTo(w / 2 - r, -h / 2);
      x.quadraticCurveTo(w / 2, -h / 2, w / 2, -h / 2 + r);
      x.lineTo(w / 2, h / 2 - r);
      x.quadraticCurveTo(w / 2, h / 2, w / 2 - r, h / 2);
      x.lineTo(-w / 2 + r, h / 2);
      x.quadraticCurveTo(-w / 2, h / 2, -w / 2, h / 2 - r);
      x.lineTo(-w / 2, -h / 2 + r);
      x.quadraticCurveTo(-w / 2, -h / 2, -w / 2 + r, -h / 2);
      x.closePath();
    }

    /* صور الفريق المرفوعة */
    const photoUrls = [
      '/images/moments/moment1.480.avif',
      '/images/moments/moment2.480.avif',
      '/images/moments/moment3.480.avif',
      '/images/moments/moment4.480.avif',
      '/images/moments/moment5.480.avif'
    ];

    let textures = { front: [], back: [] };

    function createDefaultTexture(index) {
      const c = mkc(TS, TS);
      const x = c.getContext('2d');
      // خلفية معتمة بالكامل وأنيقة
      x.fillStyle = isLight ? '#f1f5f9' : '#0a0d16';
      x.fillRect(0, 0, TS, TS);
      return c;
    }

    // تهيئة أولية
    for (let i = 0; i < RING.n; i++) {
      const def = createDefaultTexture(i);
      textures.front.push(def);
      textures.back.push(def);
    }

    // تحميل الصور الحقيقية وتوليد البلاطات
    const loadedImages = [];
    let loadedCount = 0;

    photoUrls.forEach((url, idx) => {
      const img = new Image();
      img.crossOrigin = 'anonymous';
      // Build textures on the first photo (something to show at once) and once all
      // have settled, not on every arrival (each build redraws 24 tile canvases).
      const settle = () => {
        const valid = loadedImages.filter(Boolean).length;
        if (valid > 0 && (valid === 1 || loadedCount === photoUrls.length)) buildPhotoTextures();
      };
      img.onload = () => {
        if (!isMounted) return;
        loadedImages[idx] = img;
        loadedCount++;
        settle();
      };
      img.onerror = () => {
        if (!isMounted) return;
        loadedCount++;
        settle();
      };
      img.src = url;
    });

    function drawCover(ctx, img, w, h) {
      const imgRatio = img.width / img.height;
      const targetRatio = w / h;
      let sw, sh, sx, sy;
      if (imgRatio > targetRatio) {
        sh = img.height;
        sw = sh * targetRatio;
        sx = (img.width - sw) / 2;
        sy = 0;
      } else {
        sw = img.width;
        sh = sw / targetRatio;
        sx = 0;
        sy = (img.height - sh) / 2;
      }
      ctx.drawImage(img, sx, sy, sw, sh, 0, 0, w, h);
    }

    let photoBuild = 0;
    function buildPhotoTextures() {
      const front = [];
      const back = [];
      const validImages = loadedImages.filter(Boolean);
      if (validImages.length === 0) return;

      // One texture per photo (drawTile cycles through them), one per task: building all 12 cards in a single
      // task froze the scroll on phones.
      const build = ++photoBuild;
      const buildNext = () => {
        if (!isMounted || build !== photoBuild) return;
        const img = validImages[front.length];
        const c = mkc(TS, TS);
        const x = c.getContext('2d');

        // خلفية معتمة بنسبة 100% لمنع أي شفافية
        x.fillStyle = isLight ? '#ffffff' : '#070a12';
        x.fillRect(0, 0, TS, TS);

        if (img) {
          drawCover(x, img, TS, TS);
        }

        // تدرج ظل سينمائي ناعم وحيادي عند الحواف (دون أي خطوط ملونة)
        const vig = x.createRadialGradient(TS / 2, TS / 2, TS * 0.38, TS / 2, TS / 2, TS * 0.72);
        vig.addColorStop(0, 'rgba(0,0,0,0)');
        vig.addColorStop(1, isLight ? 'rgba(0,0,0,0.15)' : 'rgba(0,0,0,0.4)');
        x.fillStyle = vig;
        x.fillRect(0, 0, TS, TS);

        // تأثير Film Grain خفيف جداً
        x.save();
        x.globalCompositeOperation = 'overlay';
        x.globalAlpha = isLight ? 0.03 : 0.07;
        const p = x.createPattern(grainTile, 'repeat');
        if (p) {
          x.fillStyle = p;
          x.fillRect(0, 0, TS, TS);
        }
        x.restore();

        front.push(c);

        // الوجه الخلفي للبلاطة معتم 100% ويحافظ على الصورة دون شفافية
        const d = mkc(TS, TS);
        const y = d.getContext('2d');
        y.fillStyle = isLight ? '#ffffff' : '#070a12';
        y.fillRect(0, 0, TS, TS);
        y.drawImage(c, 0, 0);

        // طبقة تغشية ناعمة جداً ومعتمة للوجه الخلفي
        if (isLight) {
          y.fillStyle = 'rgba(248, 250, 252, 0.35)';
          y.fillRect(0, 0, TS, TS);
        } else {
          y.fillStyle = 'rgba(7, 10, 18, 0.35)';
          y.fillRect(0, 0, TS, TS);
        }
        back.push(d);
        if (front.length < validImages.length) {
          window.setTimeout(buildNext, 0);
          return;
        }
        textures = { front, back };
        scheduleBake();
      };
      buildNext();
    }

    /* ── Pre-baked tiles (performance) ─────────────────────────────────────
       The ring used to draw every card each frame with shadowBlur, a rounded clip,
       ctx.filter (light mode) and a stroke — 12 cards × 60 fps of the canvas'
       most expensive operations on the main thread. The card (background, photo,
       filter, border) is now drawn once into a canvas sized for its on-screen
       size, and the shadow is one shared pre-blurred sprite; each frame only does
       two drawImage calls per card with the same transform. Rebaked on resize
       and theme change. */
    let tiles = null;
    let bakeHandle = 0;

    // Photos arrive one by one and resize can fire repeatedly: coalesce into a single
    // bake at the next idle moment instead of re-baking 24 cards each time.
    function scheduleBake() {
      if (bakeHandle) return;
      const run = () => {
        bakeHandle = 0;
        if (isMounted) bakeTiles();
      };
      bakeHandle = window.requestIdleCallback
        ? window.requestIdleCallback(run, { timeout: 400 })
        : window.setTimeout(run, 120);
    }

    function bakeTiles() {
      if (!textures.front.length || !K) return;
      // on-screen card width ≈ K × RING.tile (device px); bake at ~1.6× that
      const screenTile = K * RING.tile;
      const TB = Math.max(256, Math.min(TS, Math.round(screenTile * 1.6)));
      const u = TB / TS; // baked px per tile unit
      const R = TS * RING.radius * u;
      const pxPerTB = screenTile / TB; // screen px per baked px

      const bake = (src, facing) => {
        const c = mkc(TB, TB);
        const x = c.getContext('2d');
        x.translate(TB / 2, TB / 2);
        roundRectPath(x, TB, TB, R);
        x.clip();
        x.fillStyle = isLight ? '#ffffff' : '#05070e';
        x.fillRect(-TB / 2, -TB / 2, TB, TB);
        if (isLight && facing) x.filter = 'contrast(1.08) saturate(1.06)';
        x.drawImage(src, -TB / 2, -TB / 2, TB, TB);
        x.filter = 'none';
        const strokeW = (facing ? 6 : 3.5) * u;
        x.strokeStyle = isLight
          ? (facing ? 'rgba(2, 132, 199, 0.6)' : 'rgba(15, 23, 42, 0.18)')
          : (facing ? 'rgba(0, 210, 255, 0.65)' : 'rgba(255, 255, 255, 0.25)');
        x.lineWidth = strokeW;
        roundRectPath(x, TB - strokeW, TB - strokeW, R);
        x.stroke();
        return c;
      };

      // Shadow sprite: blur/offset converted from screen px to baked px
      const shadowSprite = (facing) => {
        const blur = (isLight ? (facing ? 32 : 16) : (facing ? 28 : 12)) / pxPerTB;
        const offY = (isLight ? (facing ? 14 : 6) : (facing ? 10 : 4)) / pxPerTB;
        const pad = Math.ceil(blur * 1.6 + offY + 4);
        const c = mkc(TB + pad * 2, TB + pad * 2);
        const x = c.getContext('2d');
        x.translate(c.width / 2, c.height / 2);
        x.shadowColor = isLight
          ? (facing ? 'rgba(15, 23, 42, 0.28)' : 'rgba(15, 23, 42, 0.1)')
          : (facing ? 'rgba(0, 210, 255, 0.45)' : 'rgba(0, 0, 0, 0.8)');
        x.shadowBlur = blur;
        x.shadowOffsetY = offY;
        x.fillStyle = isLight ? '#ffffff' : '#05070e';
        roundRectPath(x, TB, TB, R);
        x.fill();
        return { c, pad: pad / u }; // pad in tile units
      };

      tiles = {
        front: textures.front.map((t) => bake(t, true)),
        back: textures.back.map((t) => bake(t, false)),
        shadowFront: shadowSprite(true),
        shadowBack: shadowSprite(false)
      };
    }

    /* أبعاد الكانفاس والطبقات */
    let W = 0;
    let H = 0;
    let K = 1;
    let OX = 0;
    let OY = 0;
    let headLayer = null;
    let labelLayer = null;

    function d2sx(x) {
      return OX + x * K;
    }
    function d2sy(y) {
      return OY + y * K;
    }

    /* رسم العنوان الرئيسي باللغة العربية بجودة فائقة */
    function buildHead() {
      headLayer = mkc(Math.max(1, W), Math.max(1, H));
      const x = headLayer.getContext('2d');

      const cx = d2sx(RING.cx);
      const cy = d2sy(RING.cy - 60);

      // إضاءة هالة خلف العنوان بالأزرق والتركوازي المتناسق مع الهوية البصرية لتكنو إنجاز
      const glow = x.createRadialGradient(cx, cy, 30 * K, cx, cy, 660 * K);
      if (isLight) {
        glow.addColorStop(0, 'rgba(0, 210, 255, 0.22)');
        glow.addColorStop(0.5, 'rgba(2, 132, 199, 0.1)');
        glow.addColorStop(1, 'rgba(248, 250, 252, 0)');
      } else {
        glow.addColorStop(0, 'rgba(0, 210, 255, 0.42)');
        glow.addColorStop(0.45, 'rgba(0, 140, 255, 0.24)');
        glow.addColorStop(0.75, 'rgba(10, 238, 195, 0.1)');
        glow.addColorStop(1, 'rgba(0, 0, 0, 0)');
      }
      x.fillStyle = glow;
      x.fillRect(0, 0, W, H);

      // النص الرئيسي بخط Readex Pro بحجم أكبر وأوضح
      x.save();
      const fontSize = Math.round(168 * K);
      x.font = `800 ${fontSize}px "Readex Pro", "Segoe UI", system-ui, sans-serif`;
      x.textAlign = 'center';
      x.textBaseline = 'middle';
      x.direction = lang === 'ar' ? 'rtl' : 'ltr';

      if (isLight) {
        // إضاءة ظل تقنية ناعمة وعالية التباين
        x.shadowColor = 'rgba(2, 132, 199, 0.22)';
        x.shadowBlur = 20 * K;
        x.shadowOffsetY = 4 * K;

        // تدرج لوني عالي التباين متناسق مع هوية الموقع (سماوي / كحلي هندسي داكن دون أي لون بنفسجي)
        const textGrad = x.createLinearGradient(0, cy - fontSize / 2, 0, cy + fontSize / 2);
        textGrad.addColorStop(0, '#0a0f1d');
        textGrad.addColorStop(0.52, '#0369a1');
        textGrad.addColorStop(1, '#0284c7');
        x.fillStyle = textGrad;
      } else {
        // إضاءة متوهجة تركوازية وزرقاء حول الكلمة لتلائم الهوية البصرية
        x.shadowColor = 'rgba(0, 210, 255, 0.6)';
        x.shadowBlur = 38 * K;
        x.shadowOffsetY = 6 * K;

        // نفس الألوان الأصلية للنص
        const textGrad = x.createLinearGradient(0, cy - fontSize / 2, 0, cy + fontSize / 2);
        textGrad.addColorStop(0, '#ffffff');
        textGrad.addColorStop(0.7, '#f3f0ff');
        textGrad.addColorStop(1, '#c4b5fd');
        x.fillStyle = textGrad;
      }

      x.fillText(lang === 'ar' ? 'لحظات الفريق' : 'Team Moments', cx, cy);
      x.restore();
    }

    /* رسم الملاحظات الجانبية */
    function buildLabels() {
      labelLayer = mkc(Math.max(1, W), Math.max(1, H));
    }


    function resize() {
      const dpr = Math.min(window.devicePixelRatio || 1, 1);
      const parent = cv.parentElement;
      const rect = parent ? parent.getBoundingClientRect() : cv.getBoundingClientRect();
      const clientW = rect.width || window.innerWidth;
      const clientH = rect.height || window.innerHeight;
      const nextW = Math.round(clientW * dpr);
      const nextH = Math.round(clientH * dpr);
      // Phones fire resize whenever the address bar slides: same size, nothing to rebuild.
      if (nextW === W && nextH === H) return;
      W = nextW;
      H = nextH;
      cv.width = W;
      cv.height = H;
      const isMobile = clientW < 768;
      const S = isMobile ? Math.min(W * 1.28, H * DASP * 1.05) : Math.min(W * 1.12, H * DASP * 1.08);
      K = (S / DW) * (isMobile ? 1.35 : 1.25);
      OX = (W - DW * K) / 2;
      OY = (H - DH * K) / 2;
      buildHead();
      buildLabels();
      bgLayer = null;
      tiles = null;
      scheduleBake();
    }

    function project(p) {
      const k = (RING.a * K * RING.dist) / (RING.dist - p[2]);
      return [d2sx(RING.cx) + k * p[0], d2sy(RING.cy) + k * p[1], k];
    }

    function drawTile(i, psi) {
      const c = Math.cos(psi);
      const s = Math.sin(psi);
      const C = [c * U[0] + s * V[0], c * U[1] + s * V[1], c * U[2] + s * V[2]];
      const T = [-s * U[0] + c * V[0], -s * U[1] + c * V[1], -s * U[2] + c * V[2]];
      const h = RING.tile / (2 * RING.a);
      const p0 = project(C);
      const pT = project([C[0] + T[0] * h, C[1] + T[1] * h, C[2] + T[2] * h]);
      const pA = project([C[0] + AXIS[0] * h, C[1] + AXIS[1] * h, C[2] + AXIS[2] * h]);
      const ex = pT[0] - p0[0];
      const ey = pT[1] - p0[1];
      const fx = pA[0] - p0[0];
      const fy = pA[1] - p0[1];

      if (Math.abs(ex * fy - ey * fx) < 0.4) return;

      const facing = C[2] > 0;
      const img = (facing ? textures.front : textures.back)[i % textures.front.length];
      if (!img) return;

      // Fast path: pre-baked shadow + card, same transform as below
      if (tiles) {
        const tile = (facing ? tiles.front : tiles.back)[i % tiles.front.length];
        const sh = facing ? tiles.shadowFront : tiles.shadowBack;
        ctx.setTransform((-ex * 2) / TS, (-ey * 2) / TS, (-fx * 2) / TS, (-fy * 2) / TS, p0[0], p0[1]);
        const half = TS / 2 + sh.pad;
        ctx.drawImage(sh.c, -half, -half, half * 2, half * 2);
        ctx.drawImage(tile, -TS / 2, -TS / 2, TS, TS);
        ctx.setTransform(1, 0, 0, 1, 0, 0);
        return;
      }

      ctx.save();
      // تعديل اتجاه المحاور لضبط الصور لتظهر بالاتجاه الصحيح والمعتدل (Upright)
      ctx.setTransform((-ex * 2) / TS, (-ey * 2) / TS, (-fx * 2) / TS, (-fy * 2) / TS, p0[0], p0[1]);

      // رسم ظل مجسم عميق ومحدد للبطاقة يمنع ظهورها باهتة في وضع اللايت مود
      ctx.save();
      roundRectPath(ctx, TS, TS, TS * RING.radius);
      if (isLight) {
        ctx.shadowColor = facing ? 'rgba(15, 23, 42, 0.28)' : 'rgba(15, 23, 42, 0.1)';
        ctx.shadowBlur = facing ? 32 : 16;
        ctx.shadowOffsetY = facing ? 14 : 6;
        ctx.fillStyle = '#ffffff';
      } else {
        ctx.shadowColor = facing ? 'rgba(0, 210, 255, 0.45)' : 'rgba(0, 0, 0, 0.8)';
        ctx.shadowBlur = facing ? 28 : 12;
        ctx.shadowOffsetY = facing ? 10 : 4;
        ctx.fillStyle = '#05070e';
      }
      ctx.fill();
      ctx.restore();

      // قص المحتوى بحدود البطاقة المنحنية
      roundRectPath(ctx, TS, TS, TS * RING.radius);
      ctx.clip();

      // خلفية معتمة بنسبة 100% خلف الصورة تماماً لمنع أي شفافية
      ctx.fillStyle = isLight ? '#ffffff' : '#05070e';
      ctx.fillRect(-TS / 2, -TS / 2, TS, TS);

      // رسم الصورة مع تعزيز التباين والحيوية في اللايت مود لمنع بهتان الوجه الأمامي
      if (isLight && facing) {
        ctx.filter = 'contrast(1.08) saturate(1.06)';
      }
      ctx.drawImage(img, -TS / 2, -TS / 2, TS, TS);
      if (isLight && facing) {
        ctx.filter = 'none';
      }

      // إطار حدودي أنيق وواضح ومتباين يحيط بالبطاقة
      const strokeW = facing ? 6 : 3.5;
      ctx.strokeStyle = isLight 
        ? (facing ? 'rgba(2, 132, 199, 0.6)' : 'rgba(15, 23, 42, 0.18)') 
        : (facing ? 'rgba(0, 210, 255, 0.65)' : 'rgba(255, 255, 255, 0.25)');
      ctx.lineWidth = strokeW;
      roundRectPath(ctx, TS - strokeW, TS - strokeW, TS * RING.radius);
      ctx.stroke();

      ctx.restore();
      ctx.setTransform(1, 0, 0, 1, 0, 0);
    }

    // Background gradients are static: drawn once per size/theme, then copied.
    let bgLayer = null;
    function buildBackground() {
      bgLayer = mkc(Math.max(1, W), Math.max(1, H));
      paintBackground(bgLayer.getContext('2d'));
    }

    function render(t) {
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      if (!bgLayer || bgLayer.width !== W || bgLayer.height !== H) buildBackground();
      ctx.drawImage(bgLayer, 0, 0);
      drawRing(t);
    }

    function paintBackground(ctx) {
      if (isLight) {
        // Luxury Tech Light Gradient Background
        const bgGrad = ctx.createRadialGradient(W / 2, H * 0.45, 100 * K, W / 2, H / 2, Math.max(W, H) * 0.85);
        bgGrad.addColorStop(0, '#ffffff');
        bgGrad.addColorStop(0.45, '#f8fafc');
        bgGrad.addColorStop(0.8, '#f1f5f9');
        bgGrad.addColorStop(1, '#e2e8f0');
        ctx.fillStyle = bgGrad;
        ctx.fillRect(0, 0, W, H);

        // Subtle glowing atmospheric aura
        const aura = ctx.createRadialGradient(W / 2, H * 0.48, 50 * K, W / 2, H * 0.48, 650 * K);
        aura.addColorStop(0, 'rgba(0, 210, 255, 0.12)');
        aura.addColorStop(0.5, 'rgba(2, 132, 199, 0.05)');
        aura.addColorStop(1, 'rgba(248, 250, 252, 0)');
        ctx.fillStyle = aura;
        ctx.fillRect(0, 0, W, H);
      } else {
        ctx.fillStyle = '#050508';
        ctx.fillRect(0, 0, W, H);

        // Subtle atmospheric cyan / turquoise aura in dark mode
        const darkAura = ctx.createRadialGradient(W / 2, H * 0.48, 40 * K, W / 2, H * 0.48, 680 * K);
        darkAura.addColorStop(0, 'rgba(0, 210, 255, 0.1)');
        darkAura.addColorStop(0.5, 'rgba(0, 140, 255, 0.04)');
        darkAura.addColorStop(1, 'rgba(0, 0, 0, 0)');
        ctx.fillStyle = darkAura;
        ctx.fillRect(0, 0, W, H);
      }
    }

    function drawRing(t) {
      ctx.imageSmoothingQuality = 'high';

      const spin = (t / DUR) * Math.PI * 2;
      const list = [];
      for (let i = 0; i < RING.n; i++) {
        const psi = (RING.phase * Math.PI) / 180 - (i * 2 * Math.PI) / RING.n + spin;
        const c = Math.cos(psi);
        const s = Math.sin(psi);
        list.push({ i, psi, z: c * U[2] + s * V[2] });
      }
      list.sort((a, b) => a.z - b.z);

      let drawnText = false;
      for (let i = 0; i < list.length; i++) {
        if (!drawnText && list[i].z > 0) {
          if (headLayer) ctx.drawImage(headLayer, 0, 0);
          drawnText = true;
        }
        drawTile(list[i].i, list[i].psi);
      }
      if (!drawnText && headLayer) ctx.drawImage(headLayer, 0, 0);
      if (labelLayer) ctx.drawImage(labelLayer, 0, 0);
    }

    let isVisible = false;
    const t0 = performance.now();
    let lastPaint = 0;
    let frameMs = 0;
    function frame(now) {
      if (!isMounted || !isVisible || document.hidden) {
        animId = null;
        return;
      }
      // Cap the spin to 30fps: the rotation is slow, so this halves canvas work
      // (the ring was the page's main-thread hog under CPU throttling).
      // Adaptive: a slow frame (>180ms, e.g. low-end CPU) backs the spin off to ~5fps
      // so the page never blocks; fast devices keep a smooth 30fps.
      frameMs = frameMs ? frameMs * 0.7 + (now - lastPaint) * 0.3 : 33;
      const interval = frameMs > 180 ? 200 : 33;
      if (now - lastPaint >= interval) {
        lastPaint = now;
        const tNow = ((now - t0) / 1000) % DUR;
        render(tNow);
      }
      animId = requestAnimationFrame(frame);
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry.isIntersecting;
        if (isVisible) {
          if (!animId) {
            animId = requestAnimationFrame(frame);
          }
        } else {
          if (animId) {
            cancelAnimationFrame(animId);
            animId = null;
          }
        }
      },
      { threshold: 0.02 }
    );
    observer.observe(cv);

    window.addEventListener('resize', resize);
    resize();

    // إعادة رسم النصوص فور اكتمال تحميل خط Readex Pro
    if (document.fonts?.ready) {
      document.fonts.ready.then(() => {
        if (!isMounted) return;
        buildHead();
        buildLabels();
      });
    }

    return () => {
      isMounted = false;
      observer.disconnect();
      if (animId) cancelAnimationFrame(animId);
      window.removeEventListener('resize', resize);
    };
  }, [lang, theme]);

  return (
    <div className="team-moments-wrapper">
      <canvas ref={canvasRef} className="team-moments-canvas" aria-hidden="true" />
    </div>
  );
}
