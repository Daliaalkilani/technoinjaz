/* Project orbit engine — a scroll-driven helical "wall of screens" (WebGL, 2D-canvas fallback).
 * Ported from the owner's MohBuild "مدار المشاريع" page and re-themed for technoenjaz.com:
 * the viewer travels down a shaft of project covers, lands on three ground rings around a glowing
 * pool, then the page continues into the catalog. Hover lights a screen, click opens the project.
 * Items are passed in ({ name, img: HTMLImageElement, href }); nothing here touches React. */

export interface OrbitItem {
  slug: string;
  name: string;
  img: HTMLImageElement;
  href: string;
}

export interface OrbitOptions {
  section: HTMLElement;
  stage: HTMLElement;
  canvas: HTMLCanvasElement;
  pool: HTMLElement;
  person: HTMLElement;
  intro: HTMLElement;
  hint: HTMLElement;
  items: OrbitItem[];
  turns?: number;
  onSelect: (item: OrbitItem) => void;
}

type Panel = {
  id: number;
  item: OrbitItem;
  mesh: Float32Array;
  hot?: number;
  path?: Path2D;
  point?: (u: number, v: number) => [number, number];
  segments?: number;
  height?: number;
  alpha?: number;
  lum?: number;
  z?: number;
};

const { sin, cos, abs, min, max, PI } = Math;
const clamp = (x: number) => min(1, max(0, x));
const smooth = (a: number, b: number, x: number) => { const t = clamp((x - a) / (b - a)); return t * t * (3 - 2 * t); };
const mix = (a: number, b: number, t: number) => a + (b - a) * t;

/** The glow is laid out this many times smaller and scaled back up by the engine. At full size its layer is about
 * 5900x3900 device pixels (~90 MB) on a 3x phone, and Chrome on Android painted only its
 * upper half (the blue circle was cut in a straight line). It is a smooth gradient, so upscaling does not show. */
const POOL_SHRINK = 4;

export function createProjectOrbit(o: OrbitOptions): () => void {
  let canvas = o.canvas, pool = o.pool, person = o.person, intro = o.intro, hint = o.hint, section = o.section, stage = o.stage;
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  /** Touch devices get the light path whatever their width: a phone in "desktop site" mode is 980px wide. */
  const touch = matchMedia('(pointer: coarse)').matches;
  /** Canvas pixels on touch devices: the start value, and the floor the adaptive quality may drop to. */
  const TOUCH_PIXELS = 1.4e6, MIN_PIXELS = .6e6;
  const TURNS = o.turns ?? Math.max(3, Math.ceil(o.items.length / 8));
  let W = 0, H = 0, ratio = 1, personLevel = 0, slowFrames = 0, slowTime = 0, portrait = false, frame = 0, pos = 0, target = 0, previous = 0, hover: Panel | null = null, panels: Panel[] = [];
  let mx = 0, my = 0, px = 0, py = 0;
  let gl: WebGLRenderingContext | null = canvas.getContext('webgl', { alpha: true, antialias: false, premultipliedAlpha: true, depth: false });
  let ctx: CanvasRenderingContext2D | null = null;
  let draw!: (p: Panel) => void;
  let clear!: () => void;
  // 24 slices per screen on desktop; 12 on phones halves the draw calls (the jank the owner saw on scroll).
  let slices = 24;
  /** Cover uploads (draw + mipmaps) are the costly part of a scroll frame: at most this many per frame, the rest wait. */
  const UPLOADS_PER_FRAME = 2;
  let uploads = 0, deferred = false, warmHandle = 0;
  /** Uploads one downloaded cover that has no texture yet; false when there is none (WebGL only). */
  let warmOne: () => boolean = () => false;
  const N = o.items.length;
  /** Follows the site theme (`html.light` / `data-theme`): white ambience in light mode, navy in dark. */
  const isLight = () => {
    const root = document.documentElement;
    return root.dataset.theme ? root.dataset.theme === 'light' : root.classList.contains('light');
  };
  let light = isLight();
  const themeObserver = new MutationObserver(() => { light = isLight(); request(); });
  themeObserver.observe(document.documentElement, { attributes: true, attributeFilter: ['class', 'data-theme'] });

  function initGL() {
    const g = gl!;
    const program = g.createProgram()!;
    function shader(type: number, text: string) {
      const s = g.createShader(type)!; g.shaderSource(s, text); g.compileShader(s);
      if (!g.getShaderParameter(s, g.COMPILE_STATUS)) throw Error(g.getShaderInfoLog(s) || 'shader');
      g.attachShader(program, s);
    }
    shader(g.VERTEX_SHADER, `
      attribute vec4 vertex;
      varying vec2 uv;
      uniform vec2 resolution;
      void main(){
        uv=vertex.zw;
        gl_Position=vec4((vertex.xy/resolution*2.-1.)*vec2(1.,-1.),0.,1.);
      }`);
    // Rounded, rim-lit screens; the rim/glow colours follow the brand (cyan / teal), the ambience follows the theme.
    shader(g.FRAGMENT_SHADER, `
      precision mediump float;
      uniform sampler2D photo;
      uniform vec4 lights;
      uniform float uLight;
      varying vec2 uv;
      void main(){
        vec2 q=(abs(uv-.5)-.5)*vec2(1.78,1.);
        float r=.048;
        vec2 corner=q+vec2(r);
        float d=length(max(corner,0.))+min(max(corner.x,corner.y),0.)-r;
        float border=lights.w;
        float gloss=.52+.39*cos(uv.x*4.6-uv.y*2.+.4);
        vec3 rim=mix(mix(vec3(.02,.22,.30),vec3(.55,.93,1.),gloss),mix(vec3(.03,.40,.58),vec3(.0,.72,.95),gloss),uLight);
        float inner=1.-smoothstep(-border,-border*.48,d);
        float edge=1.-smoothstep(-border*.15,border*.2,d);
        vec3 col=texture2D(photo,clamp(uv,0.,1.)).rgb;
        vec3 ambient=mix(vec3(.035,.008,.062),vec3(.97,.98,.99),uLight);
        col=mix(ambient,col,mix(lights.x,1.,.5*uLight));
        col+=vec3(.0,.30,.36)*pow(abs(uv.x-.5)*2.,6.)*.23*(1.-uLight*.7);
        col+=vec3(.10,.20,.42)*pow(max(0.,1.-uv.y),6.)*.26*(1.-uLight*.7);
        col=mix(rim*(.74+lights.z*.42),col,inner);
        float glow=exp(-max(0.,d)*34.)*(.49+lights.z*.35);
        float fade=mix(1.,clamp(lights.x*1.7,0.,1.),.5*uLight);  /* light theme: far screens thin out into the sky */
        gl_FragColor=vec4(mix(mix(vec3(.0,.72,1.),vec3(.0,.62,.9),uLight),col,edge),max(edge,glow)*lights.y*fade);
      }`);
    g.linkProgram(program);
    if (!g.getProgramParameter(program, g.LINK_STATUS)) throw Error(g.getProgramInfoLog(program) || 'link');
    g.useProgram(program);
    const loc = g.getAttribLocation(program, 'vertex');
    const res = g.getUniformLocation(program, 'resolution'), lightLoc = g.getUniformLocation(program, 'lights'), uLight = g.getUniformLocation(program, 'uLight');
    g.bindBuffer(g.ARRAY_BUFFER, g.createBuffer());
    g.enableVertexAttribArray(loc); g.vertexAttribPointer(loc, 4, g.FLOAT, false, 0, 0);
    g.enable(g.BLEND); g.blendFuncSeparate(g.SRC_ALPHA, g.ONE_MINUS_SRC_ALPHA, g.ONE, g.ONE_MINUS_SRC_ALPHA);
    g.clearColor(0, 0, 0, 0);
    // Screens that are still downloading draw as dim, unlit frames right away — the shaft is visible
    // from the first frame instead of popping in after the covers arrive (the owner's "takes time to load").
    const blank = g.createTexture()!; g.bindTexture(g.TEXTURE_2D, blank);
    g.texImage2D(g.TEXTURE_2D, 0, g.RGBA, 1, 1, 0, g.RGBA, g.UNSIGNED_BYTE, new Uint8Array([128, 128, 128, 255]));
    g.texParameteri(g.TEXTURE_2D, g.TEXTURE_MIN_FILTER, g.NEAREST); g.texParameteri(g.TEXTURE_2D, g.TEXTURE_MAG_FILTER, g.NEAREST);
    g.texParameteri(g.TEXTURE_2D, g.TEXTURE_WRAP_S, g.CLAMP_TO_EDGE); g.texParameteri(g.TEXTURE_2D, g.TEXTURE_WRAP_T, g.CLAMP_TO_EDGE);
    clear = () => { g.viewport(0, 0, canvas.width, canvas.height); g.uniform2f(res, W, H); g.uniform1f(uLight, light ? 1 : 0); g.clear(g.COLOR_BUFFER_BIT); };
    const textures: WebGLTexture[] = [];
    function texture(p: Panel) {
      const tex = g.createTexture()!; g.bindTexture(g.TEXTURE_2D, tex);
      const copy = document.createElement('canvas'); copy.width = portrait ? 512 : 1024; copy.height = portrait ? 256 : 512;
      const brush = copy.getContext('2d', { willReadFrequently: true })!; brush.imageSmoothingQuality = 'high';
      brush.drawImage(p.item.img, 0, 0, copy.width, copy.height);
      g.texImage2D(g.TEXTURE_2D, 0, g.RGBA, g.RGBA, g.UNSIGNED_BYTE, copy);
      g.texParameteri(g.TEXTURE_2D, g.TEXTURE_MIN_FILTER, g.LINEAR_MIPMAP_LINEAR);
      g.texParameteri(g.TEXTURE_2D, g.TEXTURE_WRAP_S, g.CLAMP_TO_EDGE);
      g.texParameteri(g.TEXTURE_2D, g.TEXTURE_WRAP_T, g.CLAMP_TO_EDGE);
      g.generateMipmap(g.TEXTURE_2D);
      return tex;
    }
    const loaded = (p: Panel) => p.item.img.complete && p.item.img.naturalWidth > 0;
    warmOne = () => {
      for (const ring of geometry) for (const p of ring) if (!textures[p.id] && loaded(p)) { textures[p.id] = texture(p); return true; }
      return false;
    };
    draw = (p) => {
      let ready = loaded(p);
      if (ready && !textures[p.id]) {
        if (uploads < UPLOADS_PER_FRAME) uploads++;
        else { ready = false; deferred = true; }
      }
      const tex = ready ? (textures[p.id] ?? (textures[p.id] = texture(p))) : blank;
      g.bindTexture(g.TEXTURE_2D, tex);
      g.uniform4f(lightLoc, p.lum ?? 0, p.alpha ?? 0, p.hot ?? 0, min(.024, max(.009, 1.65 / (p.height ?? 1))));
      g.bufferData(g.ARRAY_BUFFER, p.mesh, g.DYNAMIC_DRAW);
      g.drawArrays(g.TRIANGLE_STRIP, 0, p.mesh.length / 4);
    };
  }

  // Segmented canvas path for devices without WebGL.
  function fallback() {
    if (gl) {
      const next = canvas.cloneNode(false) as HTMLCanvasElement;
      canvas.replaceWith(next); canvas = next; gl = null;
    }
    ctx = canvas.getContext('2d');
    const thumbs = new Map<number, HTMLCanvasElement>();
    clear = () => { ctx!.setTransform(ratio, 0, 0, ratio, 0, 0); ctx!.clearRect(0, 0, W, H); };
    draw = (p) => {
      const c = ctx!, original = p.item.img;
      if (!original.complete || !original.naturalWidth) {
        // Still downloading: an unlit frame keeps the shaft visible from the first frame.
        c.save(); c.globalAlpha = p.alpha! * .9; c.fillStyle = light ? '#cfdde8' : '#0e1626'; c.fill(p.path!); c.restore();
        return;
      }
      let img = thumbs.get(p.id);
      if (!img) {
        img = document.createElement('canvas'); img.width = portrait ? 480 : 768; img.height = img.width * 9 / 16;
        img.getContext('2d')!.drawImage(original, 0, 0, img.width, img.height); thumbs.set(p.id, img);
      }
      c.save(); c.globalAlpha = p.alpha! * (light ? .45 + .55 * clamp((p.lum ?? 0) * 1.5) : 1);
      c.shadowColor = light ? '#1aa3e0' : '#00d2ff'; c.shadowBlur = ((p.height || 0) > 65 ? 10 : 3) * ratio; c.strokeStyle = light ? '#2aa9dd' : '#3ad9ff'; c.lineWidth = 1.5; c.stroke(p.path!); c.shadowBlur = 0;
      c.clip(p.path!);
      // Extend from the wider edge of each slice. The near half of the tunnel has its wide edge at the bottom.
      const n = p.segments!, sw = img.width / n;
      let [x, y] = p.point!(0, 0), [cd, d] = p.point!(0, 1);
      for (let i = 0; i < n; i++) {
        const [a, b] = p.point!((i + 1) / n, 0), [e, f] = p.point!((i + 1) / n, 1);
        const dx = cd - x, dy = d - y;
        const outer = Math.abs((a - x) * dy - (b - y) * dx) > Math.abs((e - cd) * dy - (f - d) * dx);
        const vx = outer ? a - x : e - cd, vy = outer ? b - y : f - d;
        const overlap = min(.5, 1.2 / max(1, Math.hypot(vx, vy)));
        c.setTransform(vx * ratio, vy * ratio, dx * ratio, dy * ratio, x * ratio, y * ratio);
        c.drawImage(img, i * sw, 0, sw, img.height, 0, 0, 1 + overlap, 1);
        x = a; y = b; cd = e; d = f;
      }
      c.setTransform(ratio, 0, 0, ratio, 0, 0);
      c.fillStyle = light ? 'rgba(248,250,252,' + clamp(1 - p.lum!) * .5 + ')' : 'rgba(3,5,8,' + clamp(1 - p.lum!) + ')'; c.fill(p.path!);
      c.strokeStyle = light ? '#1b9ed6' : '#8ee9ff'; c.lineWidth = 3; c.stroke(p.path!); c.restore();
    };
  }

  const hit = document.createElement('canvas').getContext('2d')!;
  // Each slot has a fixed elevation along a single helix (items cycle through the slots).
  // The last three turns become the three circles surrounding the pool at ground level.
  const geometry: Panel[][] = Array.from({ length: TURNS }, (_, d) =>
    Array.from({ length: 8 }, (_, i) => ({ id: d * 8 + i, item: o.items[(d * 8 + i) % N], mesh: new Float32Array((slices + 1) * 8) })));

  function panel(p: Panel, angle: number, rx: number, ry: number, h: number, alpha: number, cx: number, cy: number, level: number, tilt: number, depth: number, sign: number) {
    const s = sin(angle), c = cos(angle), light = abs(c);
    const hot = hover === p ? 1 : 0, span = .681 * (1 + .025 * hot);
    const direction = sign, front = sign < 0;
    const slope = direction * max(light, .105);
    const lean = s * direction * h * (.26 + .12 * (1 - light));
    const warp = min(1, .34 + light * 1.8);
    // Looking into the shaft, each screen is a patch of its inner wall.
    const point = (u: number, v: number): [number, number] => {
      const a = (u - .5) * span * direction;
      const edge = sin(a), bow = 1 - cos(a), rise = (.5 - v) * (1 + hot * .025);
      const radial = 1 + mix(.20, .358, smooth(.28, 1, depth)) * rise * direction;
      const axisX = rx * (s * (1 - bow) + c * edge) * radial;
      const axisY = -ry * (c * (1 - bow) - s * edge) * radial;
      if (!tilt) return [cx + axisX, cy + axisY];
      const wallX = rx * (s + slope * edge - s * bow * warp) + lean * rise + rx * edge * slope * rise * .10;
      const wallY = ry * (-c * (front ? 1.66 : 1) + (s * edge + c * bow * warp) * (front ? 1 + .66 * light : 1))
        - h * rise * (1 + edge * s * .12) * (1 - .12 * max(0, -c));
      return [cx + mix(axisX, wallX, tilt), cy + mix(axisY, wallY, tilt)];
    };
    const path = new Path2D();
    const segments = gl ? 10 : min(slices, max(10, Math.ceil(h * .16)));
    for (let j = 0; j <= segments; j++) path.lineTo(...point(j / segments, 0));
    for (let j = segments; j >= 0; j--) path.lineTo(...point(j / segments, 1));
    path.closePath();
    if (gl) {
      let k = 0;
      for (let j = 0; j <= slices; j++) {
        const u = j / slices * 1.10 - .05;
        for (const v of [-.09, 1.09]) {
          const [a, b] = point(u, v);
          p.mesh[k++] = a; p.mesh[k++] = b; p.mesh[k++] = u; p.mesh[k++] = v;
        }
      }
    }
    const groundLight = (.50 + .45 * light) * (front ? .7 : 1) * (1 - min(level, 3) * .095);
    const lum = mix((.24 + .68 * smooth(.25, 1.18, depth)) * (.69 + .31 * light) * (.93 + .07 * c), groundLight, tilt);
    const visibility = mix(.20 + .80 * smooth(0, .23, light), (.64 + .36 * smooth(0, .31, light)) * smooth(0, .034, light), tilt);
    Object.assign(p, { hot, path, point, segments, height: h, alpha: alpha * visibility, lum: hot ? 1.05 : lum, z: mix(depth, -c, tilt) });
    panels.push(p);
  }

  function render() {
    const t = pos;
    const reducedView = reduced.matches;
    const exit = reducedView ? 0 : smooth(.9, .99, t);
    if (t >= .99) { stage.style.opacity = '0'; intro.style.opacity = '0'; intro.setAttribute('inert', ''); panels = []; return; }
    const u = portrait ? min(H, W * 2.05) : H;
    const stretch = portrait ? max(.70, W / u * 1.12) : min(1.52, max(1, W / H * .705));
    const groundY = H * (portrait ? (H < 730 ? .46 : .482) : .458);
    const flight = reducedView ? 1 : clamp(t / .738);
    const tilt = smooth(.77, 1, flight);
    const landing = reducedView ? 0 : clamp((t - .738) / .224);
    const near = smooth(.0, 1, landing);
    const spiral = 1 - tilt;
    // Ease into the final orbit without stopping the scroll at level changes.
    const drop = flight + .085 * flight * (1 - flight);
    const distance = 5.45 * (1 - drop);
    const rotation = -2 * PI * 1.045 * (1 - drop) * (1 - .45 * tilt);
    const zoom = 1 + .63 * landing + 1.09 * landing * landing;
    const centerX = W * .5 + px * u * .012 + sin(rotation * 1.14) * W * .022 * spiral;
    const centerY = mix(H * (.461 + .035 * sin(rotation * 1.4)), groundY, tilt) + py * u * .009;
    const floorScale = .215 + .785 * Math.exp(-.55 * distance);
    const size = u * mix(.315 * floorScale, .226, tilt) + u * (.381 * near + .30 * exit);
    const feet = centerY + mix(size * .48, u * (.13 + .185 * near + .10 * exit), tilt);
    // The visitor stands on the pool: feet at the landing point, scaled with the rings.
    const sx = size / u;
    // Touch: the figure is its own GPU layer (ProjectOrbit.css), laid out at the power of two just above its
    // on-screen size. It is redrawn only when that step changes (not every frame) and never shrunk more than 2x,
    // so it stays sharp when far away.
    let level = 1;
    if (touch) while (level > .125 && level / 2 >= sx) level /= 2;
    if (level !== personLevel) { personLevel = level; person.style.width = u * .633 * level + 'px'; person.style.height = u * level + 'px'; }
    person.style.transform = 'translate(-50%,-50%) translate(' + (centerX - W / 2) + 'px,' + (feet - size * .5 - H / 2) + 'px) scale(' + sx / level + ')';
    person.style.opacity = String(1 - exit * .5);
    const diameter = mix(.44 * floorScale, .226, tilt) + .38 * near + .34 * exit;
    const poolY = mix(centerY, feet - size * .03, tilt);
    pool.style.transform = 'translate(-50%,-50%) translate(' + (centerX - W / 2) + 'px,' + (poolY - H / 2) + 'px) scale(' + diameter * POOL_SHRINK + ',' + diameter * POOL_SHRINK * mix(1.55, 1, tilt) + ')';
    // Only the live layers dissolve while the rings fly past — the stage keeps its own background, so the
    // page never shows through behind the shaft (owner: "the background turns transparent while scrolling").
    stage.style.opacity = '1';
    canvas.style.opacity = String(1 - exit * .6);
    const reveal = smooth(.004, .059, t);
    intro.style.opacity = String(1 - reveal);
    if (reveal > .92) intro.setAttribute('inert', ''); else intro.removeAttribute('inert');
    intro.style.transform = 'translateY(' + 40 * reveal + 'px)';
    panels = [];
    uploads = 0; deferred = false;
    clear();
    for (let d = TURNS - 1; d >= 0; d--) {
      const spin = rotation + (-.035 + .105 * d) * tilt + (2.32 + .54 * d) * landing + px * .025;
      const fade = 1 - smooth(.84 - d * .32, 1.18 - d * .32, landing);
      if (d < 3 && fade <= 0) continue;
      for (let i = 0; i < 8; i++) {
        const level = d + (i - 3.5) / 8 * spiral;
        const depth = .215 + .785 * Math.exp(.55 * (level - distance));
        const r = depth * .333 * u;
        const a = spin + i * PI * .25 + (level - distance + .9) * .355 * spiral;
        const c = cos(a);
        const ringZoom = zoom + d * (.32 * landing + .55 * landing * landing);
        const groundRadius = [.333, .598, 1.055][d] || 1.8;
        const groundDepth = [.156, .343, .673][d] || 1.32;
        const rx = mix(r * (portrait ? .84 : min(1.32, stretch * 1.06)), groundRadius * u * stretch * ringZoom, tilt);
        const ry = mix(r * (portrait ? 1.04 : .89), groundDepth * u * ringZoom * (portrait ? 1.035 : 1) * (1 - .49 * near), tilt);
        const h = mix(r * .39, groundRadius * u * .322 * ringZoom * (portrait ? .95 : 1) * (1 + .43 * near), tilt);
        const parallax = spiral * min(1.25, depth * .37);
        const cx = centerX + parallax * W * (.04 * sin(rotation + .3) + px * .02);
        const cy = centerY + parallax * H * (.034 * cos(rotation) + py * .015) - u * (.035 * landing + .15 * near + .31 * exit + d * .42 * near);
        const alpha = mix(smooth(.255, .64, depth) * (1 - smooth(3.0, 4.25, depth)), d < 3 ? fade : 0, tilt)
          * (c < 0 ? 1 - smooth(0, .30, landing) : 1);
        if (alpha < .008 || abs(rx * sin(a)) > W * .55 + rx * .56 || abs(ry * c) > H * .62 + ry * .56) continue;
        panel(geometry[d][i], a, rx, ry, h, alpha, cx, cy, d, tilt, depth, c < 0 ? -1 : 1);
      }
    }
    panels.sort((a, b) => a.z! - b.z!);
    for (const p of panels) draw(p);
    if (deferred) request();
  }

  /** Uploads downloaded covers one by one while the browser is idle, so scrolling finds them ready. */
  const idleApi = window as unknown as { requestIdleCallback?: (cb: () => void) => number; cancelIdleCallback?: (h: number) => void };
  function warm() {
    if (warmHandle || !gl) return;
    const run = () => { warmHandle = 0; if (gl && warmOne()) warm(); };
    warmHandle = idleApi.requestIdleCallback ? idleApi.requestIdleCallback(run) : window.setTimeout(run, 120);
  }

  function request() { if (!frame) frame = requestAnimationFrame(tick); }
  /** Touch: when 20 frames in a row average under ~40fps, draw fewer canvas pixels (the browser scales it up). */
  function adapt(delta: number) {
    if (!touch || !running) { slowFrames = slowTime = 0; return; }
    slowTime += delta;
    if (++slowFrames < 20) return;
    const slow = slowTime / slowFrames > 25; slowFrames = slowTime = 0;
    if (!slow || W * H * ratio * ratio <= MIN_PIXELS) return;
    ratio = max(ratio * .8, Math.sqrt(MIN_PIXELS / (W * H)));
    canvas.width = Math.round(W * ratio); canvas.height = Math.round(H * ratio);
  }
  let running = false;
  function tick(now: number) {
    frame = 0;
    adapt(now - previous);
    const delta = previous ? min(50, now - previous) : 16; previous = now;
    const step = 1 - Math.exp(-delta / 58);
    pos += (target - pos) * step; px += (mx - px) * step; py += (my - py) * step;
    if (abs(target - pos) < .000025) pos = target;
    if (abs(mx - px) < .001) px = mx;
    if (abs(my - py) < .001) py = my;
    render();
    running = pos !== target || px !== mx || py !== my;
    if (running) request();
  }
  /** The flight starts here, not at 0: the visitor already close, three rings around (owner picked this frame from a
   *  photo of the page, 2027-01-01). Only turns 0-4 are ever visible from here on. */
  const START = .622;
  function onScroll() {
    const top = section.getBoundingClientRect().top + window.scrollY;
    const travel = max(1, section.offsetHeight - H), p = clamp((window.scrollY - top) / travel);
    // The next block climbs over the orbit during the last viewport of travel. The shorter the section, the earlier
    // that starts: ease out so the rings have always landed (t = .78) by then.
    const ease = min(2, max(1, Math.log(.22 / (1 - START)) / Math.log(min(.9, H / travel))));
    target = reduced.matches ? 0 : START + (1 - START) * (1 - (1 - p) ** ease);
    hover = null; hint.hidden = true; canvas.style.cursor = '';
    request();
  }
  function resize() {
    // Resizing the canvas clears it: skip it when only the phone's address bar moved (the stage keeps its size).
    if (W === stage.clientWidth && H === stage.clientHeight) { onScroll(); return; }
    W = stage.clientWidth; H = stage.clientHeight; portrait = W / H < .95;
    // Phones: fewer slices and a lower pixel ratio keep the full-viewport redraw within budget.
    const nextSlices = touch || W < 760 ? 12 : 24;
    if (nextSlices !== slices) { slices = nextSlices; for (const ring of geometry) for (const p of ring) p.mesh = new Float32Array((slices + 1) * 8); }
    ratio = min(devicePixelRatio || 1, portrait ? 1.5 : 2, 2560 / max(W, H));
    if (touch) ratio = min(ratio, Math.sqrt(TOUCH_PIXELS / (W * H)));
    const u = portrait ? min(H, W * 2.05) : H;
    personLevel = 0; // sized by render()
    pool.style.width = u * (portrait ? 2.46 : 3.17) / POOL_SHRINK + 'px'; pool.style.height = u * 1.61 / POOL_SHRINK + 'px';
    canvas.width = Math.round(W * ratio); canvas.height = Math.round(H * ratio);
    onScroll(); pos = target;
  }
  function find(e: PointerEvent | MouseEvent): Panel | null {
    const rect = canvas.getBoundingClientRect();
    for (let i = panels.length - 1; i >= 0; i--) {
      const p = panels[i];
      if (p.alpha! > .2 && hit.isPointInPath(p.path!, e.clientX - rect.left, e.clientY - rect.top)) return p;
    }
    return null;
  }
  function bindWall() {
    canvas.addEventListener('pointermove', (e: PointerEvent) => {
      if (e.pointerType === 'touch') return;
      if (!reduced.matches) { mx = e.clientX / W * 2 - 1; my = e.clientY / H * 2 - 1; }
      hover = find(e); canvas.style.cursor = hover ? 'pointer' : '';
      hint.hidden = !hover;
      if (hover) {
        hint.textContent = hover.item.name;
        hint.style.left = min(W - hint.offsetWidth - 10, e.clientX + 15) + 'px';
        hint.style.top = min(H - 50, e.clientY + 18) + 'px';
      }
      request();
    });
    canvas.addEventListener('pointerleave', () => { hover = null; hint.hidden = true; mx = my = 0; request(); });
    canvas.addEventListener('click', (e: MouseEvent) => { const p = find(e); if (p) o.onSelect(p.item); });
  }

  if (gl) {
    try {
      initGL();
      canvas.addEventListener('webglcontextlost', () => { fallback(); bindWall(); request(); }, { once: true });
    } catch { fallback(); }
  } else fallback();
  bindWall();
  const loadHooks: Array<[HTMLImageElement, () => void]> = o.items.map(it => [it.img, () => { request(); warm(); }]);
  for (const [img, fn] of loadHooks) img.addEventListener('load', fn);
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', resize);
  reduced.addEventListener('change', resize);
  window.addEventListener('pageshow', request);
  resize();
  warm();

  return () => {
    themeObserver.disconnect();
    if (warmHandle) { if (idleApi.cancelIdleCallback) idleApi.cancelIdleCallback(warmHandle); else window.clearTimeout(warmHandle); }
    if (frame) cancelAnimationFrame(frame);
    for (const [img, fn] of loadHooks) img.removeEventListener('load', fn);
    window.removeEventListener('scroll', onScroll);
    window.removeEventListener('resize', resize);
    reduced.removeEventListener('change', resize);
    window.removeEventListener('pageshow', request);
    try { gl?.getExtension('WEBGL_lose_context')?.loseContext(); } catch { /* noop */ }
  };
}
