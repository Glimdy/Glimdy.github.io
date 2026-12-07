/* Hero point cloud (three.js r128). A sphere of points that breathes, leans toward the
   cursor and opens out as you scroll. Paused when off screen or in a background tab;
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
  const N = innerWidth < 760 ? 2600 : 4600;
  const pos = new Float32Array(N * 3), rnd = new Float32Array(N), acc = new Float32Array(N);
  const g = Math.PI * (3 - Math.sqrt(5));
  for (let i = 0; i < N; i++) {
    const y = 1 - (i / (N - 1)) * 2, r = Math.sqrt(1 - y * y), t = g * i;
    const jitter = 1 + (Math.random() - .5) * .06;
    pos.set([Math.cos(t) * r * jitter, y * jitter, Math.sin(t) * r * jitter], i * 3);
    rnd[i] = Math.random();
    acc[i] = Math.random() < .11 ? 1 : 0;
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute("position", new THREE.BufferAttribute(pos, 3));
  geo.setAttribute("aRnd", new THREE.BufferAttribute(rnd, 1));
  geo.setAttribute("aAcc", new THREE.BufferAttribute(acc, 1));

  const uniforms = {
    uTime: { value: 0 }, uScroll: { value: 0 }, uPR: { value: dpr },
    uSize: { value: innerWidth < 760 ? 15 : 19 },
    uFg: { value: new THREE.Color() }, uAcc: { value: new THREE.Color() }, uOpacity: { value: 1 },
  };
  const mat = new THREE.ShaderMaterial({
    uniforms, transparent: true, depthWrite: false,
    vertexShader: `
      attribute float aRnd; attribute float aAcc;
      uniform float uTime, uScroll, uSize, uPR;
      varying float vAcc, vAlpha;
      void main() {
        vec3 p = position;
        float n = sin(p.x * 3.1 + uTime * .55) * sin(p.y * 2.6 + uTime * .45) * sin(p.z * 3.4 + uTime * .38);
        p *= 1. + n * .13 + aRnd * .025;
        float s = uScroll;
        p *= 1. + s * (.7 + aRnd * .9);
        p.y *= 1. - s * .45;
        vec4 mv = modelViewMatrix * vec4(p, 1.);
        gl_Position = projectionMatrix * mv;
        gl_PointSize = uSize * uPR * (.55 + aRnd * .75) / -mv.z;
        vAcc = aAcc;
        vAlpha = mix(1., .18, clamp((-mv.z - 4.2) / 2.0, 0., 1.)) * (1. - s * .75);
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
  addEventListener("pointermove", (e) => { tx = (e.clientX / innerWidth - .5); ty = (e.clientY / innerHeight - .5); }, { passive: true });
  const hero = canvas.parentElement;

  const t0 = performance.now();
  function draw(now = performance.now()) {
    const t = (now - t0) / 1000;
    uniforms.uTime.value = reduced ? 2 : t;
    const h = hero.offsetHeight || innerHeight;
    uniforms.uScroll.value += (Math.min(1, Math.max(0, scrollY / h)) - uniforms.uScroll.value) * .12;
    cx += (tx - cx) * .05; cy += (ty - cy) * .05;
    group.rotation.y = t * .06 + cx * .6;
    group.rotation.x = .25 + cy * .35;
    ring.rotation.z = .35 + t * .03;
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
