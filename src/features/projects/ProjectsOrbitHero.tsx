'use client';

import React, { useEffect, useMemo, useRef, useState } from 'react';
import Link from '@/i18n/navigation';
import { Maximize2, Minimize2, LayoutGrid, X, ArrowUpRight } from 'lucide-react';
import { useThemeLanguage } from '@/context/ThemeLanguageContext';
import type { ProjectItem } from '@/data/projectsData';
import './ProjectsOrbitHero.css';

interface ProjectsOrbitHeroProps {
  projects: ProjectItem[];
}

const TURNS = [
  [0, 3, 7, 4, 13, 5, 8, 9],
  [6, 1, 11, 14, 2, 12, 15, 10],
  [4, 0, 8, 5, 9, 7, 3, 13],
  [2, 14, 10, 6, 15, 1, 12, 11],
  [9, 8, 0, 13, 5, 4, 7, 3],
  [1, 11, 2, 15, 12, 10, 6, 14],
  [0, 4, 9, 7, 8, 13, 3, 5],
  [6, 15, 1, 12, 11, 14, 10, 2],
  [8, 5, 7, 9, 0, 3, 13, 4],
];

export const ProjectsOrbitHero: React.FC<ProjectsOrbitHeroProps> = ({ projects }) => {
  const { lang } = useThemeLanguage();
  const isEn = lang === 'en';

  const orbitRef = useRef<HTMLElement | null>(null);
  const stageRef = useRef<HTMLDivElement | null>(null);
  const spaceRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const personRef = useRef<HTMLDivElement | null>(null);
  const poolRef = useRef<HTMLDivElement | null>(null);
  const introRef = useRef<HTMLDivElement | null>(null);
  const toolsRef = useRef<HTMLDivElement | null>(null);
  const hintRef = useRef<HTMLDivElement | null>(null);

  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const [audioPlaying, setAudioPlaying] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [canFullscreen, setCanFullscreen] = useState(false);

  const audioCtxRef = useRef<AudioContext | null>(null);
  const volumeGainRef = useRef<GainNode | null>(null);
  const audioPlayingRef = useRef(false);

  const showcaseProjects = useMemo(() => {
    const source = projects.slice(0, 16);
    if (source.length === 0) return [];
    const filled: ProjectItem[] = [];
    for (let i = 0; i < 16; i++) {
      filled.push(source[i % source.length]);
    }
    return filled;
  }, [projects]);

  useEffect(() => {
    setCanFullscreen(typeof document !== 'undefined' && Boolean(document.fullscreenEnabled));
    const onFsChange = () => setIsFullscreen(Boolean(document.fullscreenElement));
    document.addEventListener('fullscreenchange', onFsChange);
    return () => document.removeEventListener('fullscreenchange', onFsChange);
  }, []);

  useEffect(() => {
    const orbit = orbitRef.current;
    const stage = stageRef.current;
    const space = spaceRef.current;
    const initialCanvas = canvasRef.current;
    const person = personRef.current;
    const pool = poolRef.current;
    const intro = introRef.current;
    const tools = toolsRef.current;
    const hint = hintRef.current;

    if (
      !orbit ||
      !stage ||
      !space ||
      !initialCanvas ||
      !person ||
      !pool ||
      !intro ||
      !tools ||
      !hint ||
      showcaseProjects.length === 0
    ) {
      return;
    }

    let canvas: HTMLCanvasElement = initialCanvas;
    const { sin, cos, abs, min, max, PI } = Math;
    const clamp = (x: number) => min(1, max(0, x));
    const smooth = (a: number, b: number, x: number) => {
      const t = clamp((x - a) / (b - a));
      return t * t * (3 - 2 * t);
    };
    const mix = (a: number, b: number, t: number) => a + (b - a) * t;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');

    const items = showcaseProjects.map((project, id) => {
      const img = new Image();
      img.decoding = 'async';
      img.src = project.image;
      return {
        id,
        project,
        img,
        name: isEn ? project.titleEn || project.title : project.title,
      };
    });

    interface PanelSlot {
      id: number;
      item: (typeof items)[number];
      mesh: Float32Array;
      hot: number;
      path: Path2D;
      point: (u: number, v: number) => [number, number];
      segments: number;
      height: number;
      alpha: number;
      lum: number;
      z: number;
    }

    const slices = 24;
    const geometry: PanelSlot[][] = TURNS.map((row) =>
      row.map((id) => ({
        id,
        item: items[id],
        mesh: new Float32Array((slices + 1) * 8),
        hot: 0,
        path: new Path2D(),
        point: () => [0, 0],
        segments: 10,
        height: 100,
        alpha: 0,
        lum: 0,
        z: 0,
      }))
    );

    let W = 0;
    let H = 0;
    let ratio = 1;
    let portrait = false;
    let frame = 0;
    let pos = 0;
    let target = 0;
    let previous = 0;
    let hover: PanelSlot | null = null;
    let panels: PanelSlot[] = [];
    let mx = 0;
    let my = 0;
    let px = 0;
    let py = 0;

    let gl = canvas.getContext('webgl', {
      alpha: true,
      antialias: false,
      premultipliedAlpha: true,
      depth: false,
    });
    let ctx: CanvasRenderingContext2D | null = null;
    let draw: (p: PanelSlot) => void = () => {};
    let clear: () => void = () => {};
    const hit = document.createElement('canvas').getContext('2d');

    function initGL() {
      if (!gl) return;
      const glCtx = gl;
      const program = glCtx.createProgram();
      if (!program) throw new Error('WebGL program creation failed');

      const compileShader = (type: number, text: string) => {
        const s = glCtx.createShader(type);
        if (!s) throw new Error('Shader creation failed');
        glCtx.shaderSource(s, text);
        glCtx.compileShader(s);
        if (!glCtx.getShaderParameter(s, glCtx.COMPILE_STATUS)) {
          throw new Error(glCtx.getShaderInfoLog(s) || 'Shader compile error');
        }
        glCtx.attachShader(program, s);
      };

      compileShader(
        glCtx.VERTEX_SHADER,
        `
        attribute vec4 vertex;
        varying vec2 uv;
        uniform vec2 resolution;
        void main(){
          uv=vertex.zw;
          gl_Position=vec4((vertex.xy/resolution*2.-1.)*vec2(1.,-1.),0.,1.);
        }`
      );
      compileShader(
        glCtx.FRAGMENT_SHADER,
        `
        precision mediump float;
        uniform sampler2D photo;
        uniform vec4 lights;
        varying vec2 uv;
        void main(){
          vec2 q=(abs(uv-.5)-.5)*vec2(1.78,1.);
          float r=.048;
          vec2 corner=q+vec2(r);
          float d=length(max(corner,0.))+min(max(corner.x,corner.y),0.)-r;
          float border=lights.w;
          float gloss=.52+.39*cos(uv.x*4.6-uv.y*2.+.4);
          vec3 rim=mix(vec3(.25,.075,.45),vec3(.84,.67,1.),gloss);
          float inner=1.-smoothstep(-border,-border*.48,d);
          float edge=1.-smoothstep(-border*.15,border*.2,d);
          vec3 col=texture2D(photo,clamp(uv,0.,1.)).rgb;
          col=col*lights.x+vec3(.035,.008,.062);
          col+=vec3(.3,.16,.47)*pow(abs(uv.x-.5)*2.,6.)*.23;
          col+=vec3(.24,.11,.38)*pow(max(0.,1.-uv.y),6.)*.26;
          col=mix(rim*(.74+lights.z*.42),col,inner);
          float glow=exp(-max(0.,d)*34.)*(.49+lights.z*.35);
          gl_FragColor=vec4(mix(vec3(.55,.19,1.),col,edge),max(edge,glow)*lights.y);
        }`
      );

      glCtx.linkProgram(program);
      if (!glCtx.getProgramParameter(program, glCtx.LINK_STATUS)) {
        throw new Error(glCtx.getProgramInfoLog(program) || 'Program link error');
      }
      glCtx.useProgram(program);

      const loc = glCtx.getAttribLocation(program, 'vertex');
      const res = glCtx.getUniformLocation(program, 'resolution');
      const light = glCtx.getUniformLocation(program, 'lights');
      glCtx.bindBuffer(glCtx.ARRAY_BUFFER, glCtx.createBuffer());
      glCtx.enableVertexAttribArray(loc);
      glCtx.vertexAttribPointer(loc, 4, glCtx.FLOAT, false, 0, 0);
      glCtx.enable(glCtx.BLEND);
      glCtx.blendFuncSeparate(
        glCtx.SRC_ALPHA,
        glCtx.ONE_MINUS_SRC_ALPHA,
        glCtx.ONE,
        glCtx.ONE_MINUS_SRC_ALPHA
      );
      glCtx.clearColor(0, 0, 0, 0);

      clear = () => {
        glCtx.viewport(0, 0, canvas.width, canvas.height);
        glCtx.uniform2f(res, W, H);
        glCtx.clear(glCtx.COLOR_BUFFER_BIT);
      };

      const textures: WebGLTexture[] = [];
      const createTexture = (item: (typeof items)[number]) => {
        const tex = glCtx.createTexture()!;
        glCtx.bindTexture(glCtx.TEXTURE_2D, tex);
        const copy = document.createElement('canvas');
        copy.width = portrait ? 512 : 1024;
        copy.height = portrait ? 256 : 512;
        const brush = copy.getContext('2d', { willReadFrequently: true });
        if (brush) {
          brush.imageSmoothingQuality = 'high';
          brush.drawImage(item.img, 0, 0, copy.width, copy.height);
        }
        glCtx.texImage2D(glCtx.TEXTURE_2D, 0, glCtx.RGBA, glCtx.RGBA, glCtx.UNSIGNED_BYTE, copy);
        glCtx.texParameteri(glCtx.TEXTURE_2D, glCtx.TEXTURE_MIN_FILTER, glCtx.LINEAR_MIPMAP_LINEAR);
        glCtx.texParameteri(glCtx.TEXTURE_2D, glCtx.TEXTURE_WRAP_S, glCtx.CLAMP_TO_EDGE);
        glCtx.texParameteri(glCtx.TEXTURE_2D, glCtx.TEXTURE_WRAP_T, glCtx.CLAMP_TO_EDGE);
        glCtx.generateMipmap(glCtx.TEXTURE_2D);
        return tex;
      };

      draw = (p) => {
        if (!p.item.img.complete || !p.item.img.naturalWidth) return;
        const tex = textures[p.id] ?? (textures[p.id] = createTexture(p.item));
        glCtx.bindTexture(glCtx.TEXTURE_2D, tex);
        glCtx.uniform4f(
          light,
          p.lum,
          p.alpha,
          p.hot,
          Math.min(0.024, Math.max(0.009, 1.65 / p.height))
        );
        glCtx.bufferData(glCtx.ARRAY_BUFFER, p.mesh, glCtx.DYNAMIC_DRAW);
        glCtx.drawArrays(glCtx.TRIANGLE_STRIP, 0, p.mesh.length / 4);
      };
    }

    function fallback() {
      if (gl) {
        const next = canvas.cloneNode(false) as HTMLCanvasElement;
        canvas.replaceWith(next);
        canvas = next;
        gl = null;
      }
      ctx = canvas.getContext('2d');
      const thumbs = new Map<number, HTMLCanvasElement>();
      clear = () => {
        if (!ctx) return;
        ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
        ctx.clearRect(0, 0, W, H);
      };
      draw = (p) => {
        if (!ctx) return;
        const original = p.item.img;
        if (!original.complete || !original.naturalWidth) return;
        let img = thumbs.get(p.id);
        if (!img) {
          img = document.createElement('canvas');
          img.width = portrait ? 480 : 768;
          img.height = (img.width * 9) / 16;
          img.getContext('2d')?.drawImage(original, 0, 0, img.width, img.height);
          thumbs.set(p.id, img);
        }
        ctx.save();
        ctx.globalAlpha = p.alpha;
        ctx.shadowColor = '#8729ff';
        ctx.shadowBlur = (p.height > 65 ? 10 : 3) * ratio;
        ctx.strokeStyle = '#9152e1';
        ctx.lineWidth = 1.5;
        ctx.stroke(p.path);
        ctx.shadowBlur = 0;
        ctx.clip(p.path);

        const n = p.segments;
        const sw = img.width / n;
        let [x, y] = p.point(0, 0);
        let [c, d] = p.point(0, 1);
        for (let i = 0; i < n; i++) {
          const [a, b] = p.point((i + 1) / n, 0);
          const [e, f] = p.point((i + 1) / n, 1);
          const dx = c - x;
          const dy = d - y;
          const outer = Math.abs((a - x) * dy - (b - y) * dx) > Math.abs((e - c) * dy - (f - d) * dx);
          const vx = outer ? a - x : e - c;
          const vy = outer ? b - y : f - d;
          const overlap = min(0.5, 1.2 / max(1, Math.hypot(vx, vy)));
          ctx.setTransform(vx * ratio, vy * ratio, dx * ratio, dy * ratio, x * ratio, y * ratio);
          ctx.drawImage(img, i * sw, 0, sw, img.height, 0, 0, 1 + overlap, 1);
          x = a;
          y = b;
          c = e;
          d = f;
        }
        ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
        ctx.fillStyle = `rgba(12,3,29,${clamp(1 - p.lum)})`;
        ctx.fill(p.path);
        ctx.strokeStyle = '#b587ff';
        ctx.lineWidth = 3;
        ctx.stroke(p.path);
        ctx.restore();
      };
    }

    function computePanel(
      p: PanelSlot,
      angle: number,
      rx: number,
      ry: number,
      h: number,
      alpha: number,
      cx: number,
      cy: number,
      level: number,
      tilt: number,
      depth: number,
      sign: number
    ) {
      const s = sin(angle);
      const c = cos(angle);
      const light = abs(c);
      const hot = hover === p ? 1 : 0;
      const span = 0.681 * (1 + 0.025 * hot);
      const direction = sign;
      const front = sign < 0;
      const slope = direction * max(light, 0.105);
      const lean = s * direction * h * (0.26 + 0.12 * (1 - light));
      const warp = min(1, 0.34 + light * 1.8);

      const point = (u: number, v: number): [number, number] => {
        const a = (u - 0.5) * span * direction;
        const edge = sin(a);
        const bow = 1 - cos(a);
        const rise = (0.5 - v) * (1 + hot * 0.025);
        const radial = 1 + mix(0.2, 0.358, smooth(0.28, 1, depth)) * rise * direction;
        const axisX = rx * (s * (1 - bow) + c * edge) * radial;
        const axisY = -ry * (c * (1 - bow) - s * edge) * radial;
        if (!tilt) return [cx + axisX, cy + axisY];
        const wallX =
          rx * (s + slope * edge - s * bow * warp) +
          lean * rise +
          rx * edge * slope * rise * 0.1;
        const wallY =
          ry * (-c * (front ? 1.66 : 1) + (s * edge + c * bow * warp) * (front ? 1 + 0.66 * light : 1)) -
          h * rise * (1 + edge * s * 0.12) * (1 - 0.12 * max(0, -c));
        return [cx + mix(axisX, wallX, tilt), cy + mix(axisY, wallY, tilt)];
      };

      const path = new Path2D();
      const segments = gl ? 10 : min(slices, max(10, Math.ceil(h * 0.16)));
      for (let j = 0; j <= segments; j++) path.lineTo(...point(j / segments, 0));
      for (let j = segments; j >= 0; j--) path.lineTo(...point(j / segments, 1));
      path.closePath();

      if (gl) {
        let k = 0;
        for (let j = 0; j <= slices; j++) {
          const u = (j / slices) * 1.1 - 0.05;
          for (const v of [-0.09, 1.09]) {
            const [a, b] = point(u, v);
            p.mesh[k++] = a;
            p.mesh[k++] = b;
            p.mesh[k++] = u;
            p.mesh[k++] = v;
          }
        }
      }

      const groundLight = (0.5 + 0.45 * light) * (front ? 0.7 : 1) * (1 - min(level, 3) * 0.095);
      const lum = mix(
        (0.24 + 0.68 * smooth(0.25, 1.18, depth)) * (0.69 + 0.31 * light) * (0.93 + 0.07 * c),
        groundLight,
        tilt
      );
      const visibility = mix(
        0.2 + 0.8 * smooth(0, 0.23, light),
        (0.64 + 0.36 * smooth(0, 0.31, light)) * smooth(0, 0.034, light),
        tilt
      );

      p.hot = hot;
      p.path = path;
      p.point = point;
      p.segments = segments;
      p.height = h;
      p.alpha = alpha * visibility;
      p.lum = hot ? 1.05 : lum;
      p.z = mix(depth, -c, tilt);
      panels.push(p);
    }

    function render() {
      const t = pos;
      const reducedView = reduced.matches;
      const exit = reducedView ? 0 : smooth(0.9, 0.99, t);
      if (tools) {
        tools.style.opacity = String(1 - smooth(0.87, 0.91, t));
      }
      if (t >= 0.99) {
        if (space) space.style.opacity = '0';
        if (intro) intro.style.opacity = '0';
        panels = [];
        return;
      }

      const u = portrait ? min(H, W * 2.05) : H;
      const stretch = portrait ? max(0.7, (W / u) * 1.12) : min(1.52, max(1, (W / H) * 0.705));
      const groundY = H * (portrait ? (H < 730 ? 0.46 : 0.482) : 0.458);
      const flight = reducedView ? 1 : clamp(t / 0.738);
      const tilt = smooth(0.77, 1, flight);
      const landing = reducedView ? 0 : clamp((t - 0.738) / 0.224);
      const near = smooth(0.0, 1, landing);
      const spiral = 1 - tilt;
      const drop = flight + 0.085 * flight * (1 - flight);
      const distance = 5.45 * (1 - drop);
      const rotation = -2 * PI * 1.045 * (1 - drop) * (1 - 0.45 * tilt);
      const zoom = 1 + 0.63 * landing + 1.09 * landing * landing;
      const centerX = W * 0.5 + px * u * 0.012 + sin(rotation * 1.14) * W * 0.022 * spiral;
      const centerY = mix(H * (0.461 + 0.035 * sin(rotation * 1.4)), groundY, tilt) + py * u * 0.009;
      const floorScale = 0.215 + 0.785 * Math.exp(-0.55 * distance);
      const size = u * mix(0.315 * floorScale, 0.226, tilt) + u * (0.381 * near + 0.3 * exit);
      const feet = centerY + mix(size * 0.48, u * (0.13 + 0.185 * near + 0.1 * exit), tilt);
      const sx = size / u;

      if (person) {
        person.style.transform = `translate(-50%,-50%) translate(${centerX - W / 2}px,${feet - size * 0.5 - H / 2}px) scale(${sx})`;
        person.style.opacity = String(1 - exit);
      }
      const diameter = mix(0.44 * floorScale, 0.226, tilt) + 0.38 * near + 0.34 * exit;
      const poolY = mix(centerY, feet - size * 0.03, tilt);
      if (pool) {
        pool.style.transform = `translate(-50%,-50%) translate(${centerX - W / 2}px,${poolY - H / 2}px) scale(${diameter},${diameter * mix(1.55, 1, tilt)})`;
      }
      if (space) space.style.opacity = String(1 - exit);

      const reveal = smooth(0.004, 0.059, t);
      if (intro) {
        intro.style.opacity = String(1 - reveal);
        intro.style.transform = `translateY(${40 * reveal}px)`;
      }

      panels = [];
      clear();

      for (let d = TURNS.length - 1; d >= 0; d--) {
        const spin = rotation + (-0.035 + 0.105 * d) * tilt + (2.32 + 0.54 * d) * landing + px * 0.025;
        const fade = 1 - smooth(0.84 - d * 0.32, 1.18 - d * 0.32, landing);
        if (d < 3 && fade <= 0) continue;

        for (let i = 0; i < 8; i++) {
          const level = d + ((i - 3.5) / 8) * spiral;
          const depth = 0.215 + 0.785 * Math.exp(0.55 * (level - distance));
          const r = depth * 0.333 * u;
          const a = spin + i * PI * 0.25 + (level - distance + 0.9) * 0.355 * spiral;
          const c = cos(a);
          const ringZoom = zoom + d * (0.32 * landing + 0.55 * landing * landing);
          const groundRadius = [0.333, 0.598, 1.055][d] || 1.8;
          const groundDepth = [0.156, 0.343, 0.673][d] || 1.32;
          const rx = mix(r * (portrait ? 0.84 : min(1.32, stretch * 1.06)), groundRadius * u * stretch * ringZoom, tilt);
          const ry = mix(r * (portrait ? 1.04 : 0.89), groundDepth * u * ringZoom * (portrait ? 1.035 : 1) * (1 - 0.49 * near), tilt);
          const h = mix(r * 0.39, groundRadius * u * 0.322 * ringZoom * (portrait ? 0.95 : 1) * (1 + 0.43 * near), tilt);
          const parallax = spiral * min(1.25, depth * 0.37);
          const cx = centerX + parallax * W * (0.04 * sin(rotation + 0.3) + px * 0.02);
          const cy =
            centerY +
            parallax * H * (0.034 * cos(rotation) + py * 0.015) -
            u * (0.035 * landing + 0.15 * near + 0.31 * exit + d * 0.42 * near);
          const alpha =
            mix(smooth(0.255, 0.64, depth) * (1 - smooth(3.0, 4.25, depth)), d < 3 ? fade : 0, tilt) *
            (c < 0 ? 1 - smooth(0, 0.3, landing) : 1);

          if (alpha < 0.008 || abs(rx * sin(a)) > W * 0.55 + rx * 0.56 || abs(ry * c) > H * 0.62 + ry * 0.56) {
            continue;
          }
          computePanel(geometry[d][i], a, rx, ry, h, alpha, cx, cy, d, tilt, depth, c < 0 ? -1 : 1);
        }
      }

      panels.sort((a, b) => a.z - b.z);
      for (const p of panels) draw(p);
    }

    function request() {
      if (!frame) frame = requestAnimationFrame(tick);
    }

    function tick(now: number) {
      frame = 0;
      const delta = previous ? min(50, now - previous) : 16;
      previous = now;
      const step = 1 - Math.exp(-delta / 58);
      pos += (target - pos) * step;
      px += (mx - px) * step;
      py += (my - py) * step;
      if (abs(target - pos) < 0.000025) pos = target;
      if (abs(mx - px) < 0.001) px = mx;
      if (abs(my - py) < 0.001) py = my;
      render();
      if (pos !== target || px !== mx || py !== my) request();
    }

    function onScroll() {
      if (!orbit) return;
      target = reduced.matches ? 0 : clamp(window.scrollY / max(1, orbit.offsetHeight - H));
      hover = null;
      if (hint) hint.hidden = true;
      canvas.style.cursor = '';
      request();

      if (audioPlayingRef.current && window.scrollY >= orbit.offsetHeight - H) {
        toggleAudio();
      }
    }

    function resize() {
      if (!stage || !person || !pool) return;
      W = stage.clientWidth;
      H = stage.clientHeight;
      ratio = min(window.devicePixelRatio || 1, 2, 2560 / max(W, H));
      portrait = W / H < 0.95;
      const u = portrait ? min(H, W * 2.05) : H;
      person.style.width = `${u * 0.633}px`;
      person.style.height = `${u}px`;
      pool.style.width = `${u * (portrait ? 2.46 : 3.17)}px`;
      pool.style.height = `${u * 1.61}px`;
      person.style.top = '50%';
      pool.style.top = '50%';
      canvas.width = Math.round(W * ratio);
      canvas.height = Math.round(H * ratio);
      onScroll();
      pos = target;
    }

    function findPanel(e: PointerEvent | MouseEvent) {
      if (!hit) return undefined;
      const rect = canvas.getBoundingClientRect();
      for (let i = panels.length - 1; i >= 0; i--) {
        const p = panels[i];
        if (p.alpha > 0.2 && hit.isPointInPath(p.path, e.clientX - rect.left, e.clientY - rect.top)) {
          return p;
        }
      }
      return undefined;
    }

    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType === 'touch') return;
      if (!reduced.matches) {
        mx = (e.clientX / W) * 2 - 1;
        my = (e.clientY / H) * 2 - 1;
      }
      hover = findPanel(e) ?? null;
      canvas.style.cursor = hover ? 'pointer' : '';
      if (hint) {
        hint.hidden = !hover;
        if (hover) {
          hint.textContent = hover.item.name;
          hint.style.left = `${min(W - hint.offsetWidth - 10, e.clientX + 15)}px`;
          hint.style.top = `${min(H - 50, e.clientY + 18)}px`;
        }
      }
      request();
    };

    const onPointerLeave = () => {
      hover = null;
      if (hint) hint.hidden = true;
      mx = 0;
      my = 0;
      request();
    };

    const onCanvasClick = (e: MouseEvent) => {
      const p = findPanel(e);
      if (p) setSelectedIndex(p.id);
    };

    if (gl) {
      try {
        initGL();
        canvas.addEventListener(
          'webglcontextlost',
          () => {
            fallback();
            request();
          },
          { once: true }
        );
      } catch {
        fallback();
      }
    } else {
      fallback();
    }

    canvas.addEventListener('pointermove', onPointerMove);
    canvas.addEventListener('pointerleave', onPointerLeave);
    canvas.addEventListener('click', onCanvasClick);
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', resize);
    reduced.addEventListener('change', resize);
    items.forEach((it) => it.img.addEventListener('load', request));
    window.addEventListener('pageshow', request);
    resize();

    return () => {
      if (frame) cancelAnimationFrame(frame);
      canvas.removeEventListener('pointermove', onPointerMove);
      canvas.removeEventListener('pointerleave', onPointerLeave);
      canvas.removeEventListener('click', onCanvasClick);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', resize);
      reduced.removeEventListener('change', resize);
      items.forEach((it) => it.img.removeEventListener('load', request));
      window.removeEventListener('pageshow', request);
    };
  }, [showcaseProjects, isEn]);

  const toggleAudio = async () => {
    if (typeof window === 'undefined' || !window.AudioContext) return;
    if (!audioCtxRef.current) {
      const ac = new AudioContext();
      const gain = ac.createGain();
      gain.gain.value = 0;
      gain.connect(ac.destination);
      [110, 164.81, 220.3, 277.18, 329.63].forEach((freq, i) => {
        const note = ac.createOscillator();
        const env = ac.createGain();
        const pulse = ac.createOscillator();
        const amt = ac.createGain();
        note.frequency.value = freq;
        pulse.frequency.value = 0.06 + 0.033 * i;
        env.gain.value = 0.13 / (i + 1);
        amt.gain.value = env.gain.value * 0.8;
        pulse.connect(amt).connect(env.gain);
        note.connect(env).connect(gain);
        note.start();
        pulse.start();
      });
      audioCtxRef.current = ac;
      volumeGainRef.current = gain;
    }

    const next = !audioPlayingRef.current;
    if (next) await audioCtxRef.current.resume();
    audioPlayingRef.current = next;
    setAudioPlaying(next);
    if (volumeGainRef.current && audioCtxRef.current) {
      volumeGainRef.current.gain.setTargetAtTime(
        next ? 0.42 : 0,
        audioCtxRef.current.currentTime,
        0.18
      );
    }
  };

  const toggleFullscreen = async () => {
    try {
      if (document.fullscreenElement) await document.exitFullscreen();
      else await document.documentElement.requestFullscreen();
    } catch {
      setCanFullscreen(false);
    }
  };

  const scrollToCatalog = () => {
    const el = document.getElementById('projects-after-orbit');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    } else if (orbitRef.current) {
      window.scrollTo({ top: orbitRef.current.offsetHeight, behavior: 'smooth' });
    }
  };

  const scrollNextStep = () => {
    const orbit = orbitRef.current;
    if (!orbit) return;
    window.scrollTo({
      top: Math.min(window.scrollY + window.innerHeight * 0.95, orbit.offsetHeight),
      behavior: 'smooth',
    });
  };

  const selectedProject =
    selectedIndex !== null ? showcaseProjects[selectedIndex] : null;

  return (
    <>
      <section
        ref={orbitRef}
        id="projects-orbit"
        className="te-orbit-root"
        aria-label={isEn ? 'Projects Orbit' : 'مدار المشاريع'}
        dir={isEn ? 'ltr' : 'rtl'}
      >
        <div ref={stageRef} className="te-orbit-stage">
          <div ref={spaceRef} className="te-orbit-space">
            <div ref={poolRef} className="te-orbit-pool">
              <div className="te-orbit-pool-inner" />
            </div>
            <canvas ref={canvasRef} className="te-orbit-wall" aria-hidden="true" />
            <div ref={personRef} className="te-orbit-person">
              <img
                src="/images/projects-orbit-visitor.png"
                alt={isEn ? 'Explorer surrounded by Techno Enjaz projects' : 'مستكشف وسط مشاريع تكنو إنجاز'}
              />
            </div>
            <div className="te-orbit-vignette" />
          </div>

          <div ref={introRef} className="te-orbit-intro">
            <h1 className="te-orbit-title">
              {isEn ? 'Projects Orbit' : 'مدار المشاريع'}
            </h1>
            <button type="button" className="te-orbit-begin" onClick={scrollNextStep}>
              <span className="te-orbit-mouse" />
              <span>{isEn ? 'Scroll to explore' : 'مرّر للنزول'}</span>
            </button>
          </div>

          <div ref={toolsRef} className="te-orbit-tools">
            <div className="te-orbit-tools-left">
              <button
                type="button"
                className="te-orbit-round"
                aria-pressed={audioPlaying}
                aria-label={isEn ? 'Toggle ambient sound' : 'تشغيل الصوت'}
                title={isEn ? 'Toggle ambient sound' : 'تشغيل الصوت'}
                onClick={toggleAudio}
              >
                <span className="te-orbit-wave">
                  <i />
                  <i />
                  <i />
                  <i />
                  <i />
                </span>
              </button>

              {canFullscreen && (
                <button
                  type="button"
                  className="te-orbit-round"
                  aria-label={isEn ? 'Toggle fullscreen' : 'ملء الشاشة'}
                  title={isEn ? 'Toggle fullscreen' : 'ملء الشاشة'}
                  onClick={toggleFullscreen}
                >
                  {isFullscreen ? <Minimize2 size={18} /> : <Maximize2 size={18} />}
                </button>
              )}
            </div>

            <button
              type="button"
              className="te-orbit-jump"
              onClick={scrollToCatalog}
            >
              <LayoutGrid size={17} />
              <span>{isEn ? 'All Projects' : 'جميع المشاريع'}</span>
            </button>
          </div>

          <div ref={hintRef} className="te-orbit-hint" hidden />
        </div>
      </section>

      <div className="te-orbit-bridge" />

      {selectedProject && selectedIndex !== null && (
        <div
          className="te-orbit-modal-backdrop"
          onClick={(e) => {
            if (e.target === e.currentTarget) setSelectedIndex(null);
          }}
        >
          <div className="te-orbit-modal" role="dialog" aria-modal="true">
            <div className="te-orbit-modal-bar">
              <div>
                <h2>
                  {isEn
                    ? selectedProject.titleEn || selectedProject.title
                    : selectedProject.title}
                </h2>
                <p>
                  {isEn
                    ? selectedProject.categoryNameEn
                    : selectedProject.categoryNameAr}
                </p>
              </div>
              <button
                type="button"
                className="te-orbit-round"
                aria-label={isEn ? 'Close' : 'إغلاق'}
                onClick={() => setSelectedIndex(null)}
              >
                <X size={18} />
              </button>
            </div>

            <div className="te-orbit-modal-preview">
              <img
                src={selectedProject.image}
                alt={
                  isEn
                    ? selectedProject.altTextEn || selectedProject.titleEn || selectedProject.title
                    : selectedProject.altText || selectedProject.title
                }
              />
            </div>

            <div className="te-orbit-modal-footer">
              <div className="te-orbit-modal-actions">
                <button
                  type="button"
                  className="te-orbit-btn"
                  onClick={() =>
                    setSelectedIndex(
                      (selectedIndex - 1 + showcaseProjects.length) %
                        showcaseProjects.length
                    )
                  }
                >
                  {isEn ? 'Prev' : 'السابق'}
                </button>
                <span dir="ltr" style={{ fontSize: '0.88rem', color: '#bfb6cd' }}>
                  {selectedIndex + 1} / {showcaseProjects.length}
                </span>
                <button
                  type="button"
                  className="te-orbit-btn"
                  onClick={() =>
                    setSelectedIndex((selectedIndex + 1) % showcaseProjects.length)
                  }
                >
                  {isEn ? 'Next' : 'التالي'}
                </button>
              </div>

              <Link
                href={`/projects/${selectedProject.slug}`}
                className="te-orbit-btn te-orbit-btn-primary"
                onClick={() => setSelectedIndex(null)}
              >
                <span>{isEn ? 'Open Project' : 'عرض المشروع'}</span>
                <ArrowUpRight size={16} />
              </Link>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default ProjectsOrbitHero;
