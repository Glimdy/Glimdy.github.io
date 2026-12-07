/* Hero point cloud (three.js r128). A sphere of points that breathes, leans toward the
   cursor and opens out as you scroll. Hover it and the points settle into the Matterhorn,
   with the accent points tracing the Hörnli trail up to the hut. Paused when off screen or in a background tab;
   a single still frame with reduced motion. Colours follow the theme. */
(() => {
  const canvas = document.getElementById("field");
  if (!canvas || typeof THREE === "undefined") return;
  const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;

  let renderer;
  try { renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: false, powerPreference: "high-performance" }); }
  catch { return; }
  const dpr = Math.min(devicePixelRatio || 1, 1.5);
  renderer.setPixelRatio(dpr);

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(38, 1, .1, 50);
  camera.position.set(0, 0, 5.2);

  /* Points on a Fibonacci sphere, about one in nine picked out in the accent colour. */
  const N = innerWidth < 760 ? 3400 : 6400;
  const pos = new Float32Array(N * 3), rnd = new Float32Array(N), acc = new Float32Array(N);
  const g = Math.PI * (3 - Math.sqrt(5));
  for (let i = 0; i < N; i++) {
    const y = 1 - (i / (N - 1)) * 2, r = Math.sqrt(1 - y * y), t = g * i;
    const jitter = 1 + (Math.random() - .5) * .06;
    pos.set([Math.cos(t) * r * jitter, y * jitter, Math.sin(t) * r * jitter], i * 3);
    rnd[i] = Math.random();
    acc[i] = Math.random() < .11 ? 1 : 0;
  }
  /* The mountain: the Matterhorn's four faces with a hooked summit, cut by gullies, rising out
     of a ridged range of lower peaks. Fractal "ridged" noise gives sharp crests and valleys. */
  const hash = (x, y) => { const n = Math.sin(x * 127.1 + y * 311.7) * 43758.5453; return n - Math.floor(n); };
  function noise(x, y) {
    const ix = Math.floor(x), iy = Math.floor(y), fx = x - ix, fy = y - iy;
    const ux = fx * fx * (3 - 2 * fx), uy = fy * fy * (3 - 2 * fy);
    const a = hash(ix, iy), b = hash(ix + 1, iy), c = hash(ix, iy + 1), d = hash(ix + 1, iy + 1);
    return (a + (b - a) * ux + (c - a) * uy + (a - b - c + d) * ux * uy) * 2 - 1;
  }
  function ridged(x, y, oct) {
    let sum = 0, amp = .5, f = 1, w = 1;
    for (let i = 0; i < oct; i++) {
      let n = 1 - Math.abs(noise(x * f, y * f));
      n *= n * w; w = Math.min(1, n * 2);
      sum += n * amp; amp *= .5; f *= 2.1;
    }
    return sum;
  }
  const smoothMax = (a, b, k) => { const h = Math.max(0, Math.min(1, .5 + .5 * (a - b) / k)); return b + (a - b) * h + k * h * (1 - h); };
  function height(x, z) {
    const a = .55, u0 = x * Math.cos(a) - z * Math.sin(a), v = x * Math.sin(a) + z * Math.cos(a);
    const face = (u) => (u > 0 ? u * 1.05 : -u * 1.45) + (v > 0 ? v * 1.3 : -v * .95);
    const d0 = face(u0) / 1.15;
    const d = face(u0 - .13 * Math.pow(Math.max(0, 1 - d0), 3)) / 1.15;
    let peak = 1.72 * Math.pow(Math.max(0, 1 - d), 1.38);
    // the Hörnli shoulder: a step partway down the north-east ridge
    const ridge = Math.exp(-(((v + .02) / .1) ** 2)) * (u0 > 0 ? 1 : 0);
    peak += .16 * ridge * Math.exp(-(((d - .5) / .1) ** 2));
    // gullies running down the faces, deepest mid-mountain
    const t = peak / 1.72;
    peak -= .3 * (ridged(x * 4.2 + 7, z * 4.2 - 3, 3) - .25) * t * (1 - t) * 4 * .5;
    // the surrounding range: lower serrated peaks that fall away toward the rim
    const r = Math.hypot(x, z);
    const fall = 1 - Math.min(1, Math.max(0, (r - .75) / .5));
    const range = .95 * ridged(x * 1.7 + 2.3, z * 1.7 + 5.1, 5) * fall * fall * (3 - 2 * fall);
    let h = smoothMax(peak, range, .12);
    // rock texture everywhere, a little stronger up high
    h += .055 * noise(x * 11, z * 11) * (.35 + .65 * Math.min(1, h / .8));
    return Math.max(0, h);
  }
  function slope(x, z) {
    const e = .01, hx = (height(x + e, z) - height(x - e, z)) / (2 * e), hz = (height(x, z + e) - height(x, z - e)) / (2 * e);
    return Math.sqrt(1 + hx * hx + hz * hz);
  }
  const BASE = -.72, R = 1.25, STEP = .085;
  const mtn = new Float32Array(N * 3), trail = new Float32Array(N), shade = new Float32Array(N);
  const lx = -.62, ly = .55, lz = .56; // late-afternoon sun from the west
  const accIdx = [];
  for (let i = 0; i < N; i++) if (acc[i]) accIdx.push(i);
  const T = Math.min(170, accIdx.length);
  for (let i = 0, k = 0; i < N; i++) {
    let x, z;
    if (acc[i] && k < T) {
      /* Switchbacks from the valley up the ridge facing the camera, ending at the hut. */
      const s = k++ / (T - 1);
      /* Up the ridge that faces the camera, wandering a little either side of the crest. */
      const along = 1.22 - s * .72, w = Math.sin(s * Math.PI * 3.2) * .05 * (1 - s * .5);
      x = .52 * along + .85 * w;
      z = .85 * along - .52 * w;
      trail[i] = 1;
    } else {
      /* Most points sit on contour lines, like a hiking map, so the bends show ridges and
         gullies; the rest fill the surface. Steep ground gets more points, as it has more area. */
      const onLine = i % 10 < 7;
      for (;;) {
        const r = Math.sqrt(Math.random()) * R, t = Math.random() * Math.PI * 2;
        x = Math.cos(t) * r; z = Math.sin(t) * r;
        if (onLine) { const f = height(x, z) / STEP; if (f - Math.floor(f) > .045) continue; }
        if (Math.random() * 4 < slope(x, z)) break;
      }
    }
    mtn.set([x, BASE + height(x, z) + (trail[i] ? .025 : 0), z], i * 3);
    const e = .01, hx = (height(x + e, z) - height(x - e, z)) / (2 * e), hz = (height(x, z + e) - height(x, z - e)) / (2 * e);
    const lit = Math.pow(Math.max(0, (-hx * lx + ly - hz * lz) / Math.hypot(hx, 1, hz)), 1.8) * 1.25;
    const snow = Math.min(1, Math.max(0, (height(x, z) - .7) / .5));
    shade[i] = Math.max(.12, Math.min(1.25, lit * (1 + snow * .6) + snow * .15));
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute("position", new THREE.BufferAttribute(pos, 3));
  geo.setAttribute("aRnd", new THREE.BufferAttribute(rnd, 1));
  geo.setAttribute("aAcc", new THREE.BufferAttribute(acc, 1));
  geo.setAttribute("aMtn", new THREE.BufferAttribute(mtn, 3));
  geo.setAttribute("aTrail", new THREE.BufferAttribute(trail, 1));
  geo.setAttribute("aShade", new THREE.BufferAttribute(shade, 1));

  const uniforms = {
    uTime: { value: 0 }, uScroll: { value: 0 }, uMorph: { value: 0 }, uPR: { value: dpr },
    uSize: { value: innerWidth < 760 ? 14 : 17 },
    uFg: { value: new THREE.Color() }, uAcc: { value: new THREE.Color() }, uOpacity: { value: 1 },
  };
  const mat = new THREE.ShaderMaterial({
    uniforms, transparent: true, depthWrite: false,
    vertexShader: `
      attribute float aRnd; attribute float aAcc; attribute vec3 aMtn; attribute float aTrail; attribute float aShade;
      uniform float uTime, uScroll, uSize, uPR, uMorph;
      varying float vAcc, vAlpha;
      void main() {
        vec3 p = position;
        float n = sin(p.x * 3.1 + uTime * .55) * sin(p.y * 2.6 + uTime * .45) * sin(p.z * 3.4 + uTime * .38);
        p *= 1. + n * .13 + aRnd * .025;
        // each point leaves at its own moment, so the sphere melts into the mountain
        float m = smoothstep(aRnd * .45, aRnd * .45 + .55, uMorph);
        m = m * m * (3. - 2. * m);
        vec3 q = aMtn + vec3(0., sin(uTime * .8 + aRnd * 6.3) * .006, 0.);
        p = mix(p, q, m);
        float rim = (1. - smoothstep(.9, 1.25, length(aMtn.xz)) * m) * mix(1., max(aShade, aTrail), m);
        float s = uScroll;
        p *= 1. + s * (.7 + aRnd * .9);
        p.y *= 1. - s * .45;
        vec4 mv = modelViewMatrix * vec4(p, 1.);
        gl_Position = projectionMatrix * mv;
        gl_PointSize = uSize * uPR * mix(.55 + aRnd * .75, .72 + aRnd * .2, m) / -mv.z * mix(1., .45 + .7 * max(aShade, aTrail), m);
        vAcc = aAcc * mix(1., aTrail, m);
        vAlpha = mix(1., .18, clamp((-mv.z - 4.2) / 2.0, 0., 1.)) * (1. - s * .75) * rim;
      }`,
    fragmentShader: `
      uniform vec3 uFg, uAcc; uniform float uOpacity;
      varying float vAcc, vAlpha;
      void main() {
        float d = length(gl_PointCoord - .5);
        if (d > .5) discard;
        float a = smoothstep(.5, .15, d) * vAlpha * uOpacity;
        gl_FragColor = vec4(mix(uFg, uAcc, vAcc), a);
      }`,
  });
  const cloud = new THREE.Points(geo, mat);

  /* A thin orbit ring, tilted, for scale and a bit of structure. */
  const ringGeo = new THREE.BufferGeometry().setFromPoints(
    Array.from({ length: 181 }, (_, i) => { const a = i / 180 * Math.PI * 2; return new THREE.Vector3(Math.cos(a) * 1.3, 0, Math.sin(a) * 1.3); }));
  const ringMat = new THREE.LineBasicMaterial({ transparent: true, opacity: .28 });
  const ring = new THREE.Line(ringGeo, ringMat);
  ring.rotation.set(1.2, 0, .35);

  const group = new THREE.Group();
  group.add(cloud, ring);
  scene.add(group);

  function readColors() {
    const cs = getComputedStyle(document.documentElement);
    const light = document.documentElement.dataset.theme === "light";
    uniforms.uFg.value.set(cs.getPropertyValue("--fg").trim() || "#EDEBE6");
    uniforms.uAcc.value.set(light ? "#6F8F00" : (cs.getPropertyValue("--accent").trim() || "#CDEB5A"));
    uniforms.uOpacity.value = light ? .8 : .95;
    ringMat.color.copy(uniforms.uAcc.value);
  }
  readColors();
  document.addEventListener("themechange", () => { readColors(); if (!running) draw(); });

  function resize() {
    const w = canvas.clientWidth, h = canvas.clientHeight;
    if (!w || !h) return;
    renderer.setSize(w, h, false);
    camera.aspect = w / h; camera.updateProjectionMatrix();
    const wide = w / h > 1.05;
    group.position.set(wide ? 1.7 : 0, wide ? .1 : 1.05, 0);
    group.scale.setScalar(wide ? .74 : .7);
  }
  resize();
  addEventListener("resize", resize);

  /* Pointer and scroll, eased. */
  let tx = 0, ty = 0, cx = 0, cy = 0;
  const hero = canvas.parentElement;
  const label = document.getElementById("peakLabel");

  /* Is the pointer over the cloud? Project its centre and radius to the screen; a little
     extra room once it is a mountain, so the edge does not flicker. */
  let want = 0;
  const v3 = new THREE.Vector3();
  function over(x, y) {
    const b = canvas.getBoundingClientRect();
    v3.set(0, 0, 0); group.localToWorld(v3); v3.project(camera);
    const sx = b.left + (v3.x + 1) / 2 * b.width, sy = b.top + (1 - v3.y) / 2 * b.height;
    const px = group.scale.x * 1.05 / (Math.tan(camera.fov * Math.PI / 360) * camera.position.z) * b.height / 2;
    return Math.hypot(x - sx, y - sy) < px * (want ? 1.45 : 1.1);
  }
  function setWant(w) {
    if (w === want) return;
    want = w;
    if (label) {
      /* Sit the label just under the foot of the mountain. */
      const b = canvas.getBoundingClientRect();
      v3.set(0, BASE - .62, 0); group.localToWorld(v3); v3.project(camera);
      label.style.left = `${(v3.x + 1) / 2 * b.width}px`;
      label.style.top = `${(1 - v3.y) / 2 * b.height}px`;
      label.classList.toggle("on", !!w);
    }
    if (!running) { uniforms.uMorph.value = w; draw(); }
  }
  addEventListener("pointermove", (e) => {
    tx = (e.clientX / innerWidth - .5); ty = (e.clientY / innerHeight - .5);
    if (e.pointerType === "mouse") setWant(over(e.clientX, e.clientY) ? 1 : 0);
  }, { passive: true });
  document.addEventListener("pointerleave", () => setWant(0));
  /* Touch has no hover: a tap on the cloud toggles it. */
  addEventListener("pointerdown", (e) => { if (e.pointerType !== "mouse" && over(e.clientX, e.clientY)) setWant(want ? 0 : 1); }, { passive: true });

  const t0 = performance.now();
  function draw(now = performance.now()) {
    const t = (now - t0) / 1000;
    uniforms.uTime.value = reduced ? 2 : t;
    const h = hero.offsetHeight || innerHeight;
    uniforms.uScroll.value += (Math.min(1, Math.max(0, scrollY / h)) - uniforms.uScroll.value) * .12;
    cx += (tx - cx) * .05; cy += (ty - cy) * .05;
    const m = uniforms.uMorph.value += (want - uniforms.uMorph.value) * .016;
    group.rotation.y = t * .06 + cx * .6;
    group.rotation.x = .25 + m * .14 + cy * .35;
    ring.rotation.z = .35 + t * .03;
    ringMat.opacity = .28 * (1 - Math.min(1, m * 1.6));
    ring.visible = m < .99;
    renderer.render(scene, camera);
  }

  let running = false, visible = true, raf = 0;
  function loop(now) { draw(now); raf = requestAnimationFrame(loop); }
  function update() {
    const should = visible && !document.hidden && !reduced;
    if (should && !running) { running = true; raf = requestAnimationFrame(loop); }
    if (!should && running) { running = false; cancelAnimationFrame(raf); }
  }
  new IntersectionObserver(([en]) => { visible = en.isIntersecting; update(); }).observe(hero);
  document.addEventListener("visibilitychange", update);

  draw();
  canvas.classList.add("on");
  update();
})();
