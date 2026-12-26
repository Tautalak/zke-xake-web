// Home hero: a chess position in 3D. The pointer carries the light, so every shadow on
// the board and the camera answer together. On touch screens, scrolling moves the light.
// Nothing moves on its own: frames are drawn only while the light is travelling.
// Without WebGL, with reduced motion or with data saver, the still image in the CSS stays.
(() => {
  const host = document.querySelector("[data-eszena]");
  if (!host) return;
  const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (still || navigator.connection?.saveData) return;

  const BLACK = 0x161616, YELLOW = 0xf2d715, WHITE = 0xffffff;

  // Turned profiles, [radius, height], base to top. The base is shared.
  const BASE = [[0, 0], [.4, 0], [.42, .04], [.42, .11], [.37, .15], [.35, .2], [.36, .24], [.29, .3]];
  const PROFILE = {
    pawn: [...BASE, [.2, .42], [.14, .62], [.13, .72], [.23, .76], [.23, .8], [.13, .83], [.19, .9], [.22, 1], [.19, 1.11], [.1, 1.19], [0, 1.21]],
    rook: [...BASE, [.24, .45], [.21, .85], [.22, .95], [.31, 1], [.32, 1.04], [.31, 1.28], [.23, 1.28], [.23, 1.18], [0, 1.18]],
    bishop: [...BASE, [.2, .5], [.14, .9], [.14, 1.02], [.25, 1.07], [.25, 1.11], [.14, 1.15], [.2, 1.27], [.21, 1.38], [.15, 1.55], [.06, 1.67], [.07, 1.72], [.04, 1.77], [0, 1.78]],
    queen: [...BASE, [.22, .55], [.15, 1.1], [.15, 1.25], [.27, 1.31], [.27, 1.35], [.16, 1.4], [.2, 1.55], [.3, 1.76], [.25, 1.78], [.2, 1.72], [.1, 1.8], [.09, 1.86], [.05, 1.92], [0, 1.93]],
    king: [...BASE, [.23, .55], [.17, 1.15], [.17, 1.32], [.29, 1.38], [.29, 1.42], [.17, 1.47], [.2, 1.6], [.27, 1.82], [.24, 1.87], [.1, 1.92], [0, 1.93]],
    foot: [...BASE, [.27, .36], [.25, .4], [0, .4]],
  };
  // The same knight drawn in build.mjs (PIECES), head and neck only.
  const KNIGHT = "M92 158C98 136 98 112 92 92C87 74 86 56 78 42C74 34 69 29 64 26C66 18 66 10 63 2C57 7 52 13 48 19C44 21 40 23 37 25L8 62C4 67 2 71 2 76L2 85C2 88 4 90 7 90L19 90L14 95C19 99 25 101 31 101C41 101 48 97 52 89C52 100 46 108 40 116C30 128 22 140 21 150L20 166L92 166Z";

  // A quiet middlegame around the yellow knight: [piece, colour, file, rank]
  const POSITION = [
    ["knight", "y", 3, 4],
    ["king", "b", 5, 0], ["queen", "b", 3, 0], ["rook", "b", 7, 1], ["pawn", "b", 5, 2], ["pawn", "b", 7, 3], ["bishop", "b", 1, 1], ["pawn", "b", 2, 2],
    ["pawn", "w", 5, 4], ["bishop", "w", 6, 6], ["pawn", "w", 4, 6], ["rook", "w", 8, 4],
  ];

  const start = async () => {
    const T = await import("./vendor/three.module.min.js");
    let renderer;
    try { renderer = new T.WebGLRenderer({ antialias: true, powerPreference: "low-power" }); } catch { return; }
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = T.PCFSoftShadowMap;
    renderer.setClearColor(BLACK);
    renderer.toneMapping = T.NoToneMapping;

    const scene = new T.Scene();
    scene.fog = new T.Fog(BLACK, 9, 17);
    const camera = new T.PerspectiveCamera(32, 1, .1, 40);

    // Board: far wider than 8 × 8, so it runs off the screen like a floor
    const N = 26, px = 8;
    const c = document.createElement("canvas");
    c.width = c.height = N * px;
    const g = c.getContext("2d");
    for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) { g.fillStyle = (x + y) % 2 ? "#161616" : "#ffffff"; g.fillRect(x * px, y * px, px, px); }
    const tex = new T.CanvasTexture(c);
    tex.colorSpace = T.SRGBColorSpace;
    tex.magFilter = T.NearestFilter;
    tex.anisotropy = renderer.capabilities.getMaxAnisotropy();
    const board = new T.Mesh(new T.PlaneGeometry(N, N), new T.MeshStandardMaterial({ map: tex, roughness: .55 }));
    board.rotation.x = -Math.PI / 2;
    board.receiveShadow = true;
    scene.add(board);

    const mats = {
      w: new T.MeshStandardMaterial({ color: WHITE, roughness: .38 }),
      b: new T.MeshStandardMaterial({ color: BLACK, roughness: .3, metalness: .1 }),
      y: new T.MeshStandardMaterial({ color: YELLOW, roughness: .34 }),
    };
    const geo = {};
    for (const [k, pts] of Object.entries(PROFILE)) {
      // Keep the flat rims crisp: split the profile into a dense smooth curve only where it bends
      const curve = new T.SplineCurve(pts.map(([x, y]) => new T.Vector2(x, y)));
      geo[k] = new T.LatheGeometry(curve.getPoints(pts.length * 5).map((p) => new T.Vector2(Math.max(0, p.x), p.y)), 48);
    }
    geo.head = knightHead(T);
    geo.eye = new T.SphereGeometry(.036, 16, 12);
    geo.cross = [new T.BoxGeometry(.07, .3, .07), new T.BoxGeometry(.22, .07, .07)];
    geo.tooth = new T.BoxGeometry(.12, .12, .14);

    const add = (group, ge, mat, y = 0) => {
      const m = new T.Mesh(ge, mat);
      m.castShadow = m.receiveShadow = true;
      m.position.y = y;
      group.add(m);
      return m;
    };
    for (const [kind, col, x, z] of POSITION) {
      const o = new T.Group(), m = mats[col];
      if (kind === "knight") { add(o, geo.foot, m); add(o, geo.head, m); for (const z of [-1, 1]) add(o, geo.eye, mats.b).position.set(-.135, 1.29, z * .165); o.rotation.y = -.12; }
      else add(o, geo[kind], m);
      if (kind === "king") { add(o, geo.cross[0], m, 2.04); add(o, geo.cross[1], m, 2.07); }
      if (kind === "rook") for (let i = 0; i < 6; i++) { const t = add(o, geo.tooth, m, 1.32), r = i * Math.PI / 3; t.position.x = Math.sin(r) * .265; t.position.z = Math.cos(r) * .265; t.rotation.y = r; }
      o.position.set(x - 3.5, 0, z - 3.5);
      if (kind === "knight") o.scale.setScalar(1.3);
      scene.add(o);
    }

    scene.add(new T.HemisphereLight(WHITE, BLACK, .55));
    const lamp = new T.SpotLight(WHITE, 120, 0, .56, .8, 2);
    lamp.castShadow = true;
    lamp.shadow.mapSize.setScalar(innerWidth < 900 ? 1024 : 2048);
    lamp.shadow.camera.near = 1;
    lamp.shadow.camera.far = 22;
    lamp.shadow.bias = -.0006;
    lamp.shadow.normalBias = .02;
    lamp.shadow.radius = 3;
    scene.add(lamp, lamp.target);

    const REST = { x: -.75, y: .35 };
    const now = { ...REST }, goal = { ...REST };
    const look = new T.Vector3();
    const place = () => {
      const wide = camera.aspect > 1.15;
      // The light hangs low where the pointer is, so shadows run away from it across the board
      lamp.position.set(now.x * 6, 4.2 - Math.abs(now.x) * .6, .6 + now.y * 4.6);
      lamp.target.position.set(.3 + now.x * .5, 0, -.2);
      const turn = -.36 + now.x * .24, dist = wide ? 8 : 9;
      const tall = (wide ? 2.7 : 3.6) - now.y * .8;
      camera.position.set(Math.sin(turn) * dist, tall, Math.cos(turn) * dist);
      look.set(wide ? 0 : -.2, wide ? 1 : .8, 0);
      camera.lookAt(look);
      // On wide screens the text sits at the left: slide the picture to the right
      const w = host.clientWidth, h = host.clientHeight;
      if (wide) camera.setViewOffset(w, h, -w * .2, 0, w, h); else camera.clearViewOffset();
    };

    let raf = 0, visible = true;
    const frame = () => {
      raf = 0;
      now.x += (goal.x - now.x) * .075;
      now.y += (goal.y - now.y) * .075;
      place();
      renderer.render(scene, camera);
      if (Math.abs(goal.x - now.x) + Math.abs(goal.y - now.y) > .0015) wake();
    };
    const wake = () => { if (!raf && visible) raf = requestAnimationFrame(frame); };
    const size = () => {
      const w = host.clientWidth, h = host.clientHeight;
      renderer.setPixelRatio(Math.min(devicePixelRatio || 1, w < 900 ? 1.75 : 2));
      renderer.setSize(w, h);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      wake();
    };

    if (matchMedia("(hover: hover) and (pointer: fine)").matches) {
      const hero = host.parentElement;
      hero.addEventListener("pointermove", (e) => {
        const r = hero.getBoundingClientRect();
        goal.x = (e.clientX - r.left) / r.width * 2 - 1;
        goal.y = (e.clientY - r.top) / r.height * 2 - 1;
        wake();
      }, { passive: true });
      hero.addEventListener("pointerleave", () => { Object.assign(goal, REST); wake(); });
    } else {
      addEventListener("scroll", () => {
        const p = Math.min(1, scrollY / host.parentElement.offsetHeight);
        goal.x = REST.x + p * 1.7;
        wake();
      }, { passive: true });
    }
    new IntersectionObserver((es) => { visible = es[0].isIntersecting; wake(); }).observe(host);
    new ResizeObserver(size).observe(host);

    size();
    place();
    renderer.render(scene, camera);
    renderer.domElement.setAttribute("aria-hidden", "true");
    host.append(renderer.domElement);
    requestAnimationFrame(() => host.classList.add("on"));
  };

  // Extruded silhouette with a round edge, thinner towards the muzzle and the ears
  function knightHead(T) {
    const n = KNIGHT.match(/[A-Z]|-?[\d.]+/g), s = new T.Shape();
    const X = (v) => (v - 56) / 112 * .84, Y = (v) => (222 - v) / 112 * .84 - .06;
    for (let i = 0; i < n.length;) {
      const k = n[i++], p = [];
      while (i < n.length && !/[A-Z]/.test(n[i])) p.push(+n[i++]);
      if (k === "M") s.moveTo(X(p[0]), Y(p[1]));
      if (k === "L") s.lineTo(X(p[0]), Y(p[1]));
      if (k === "C") s.bezierCurveTo(X(p[0]), Y(p[1]), X(p[2]), Y(p[3]), X(p[4]), Y(p[5]));
    }
    const depth = .2, b = .1;
    const ge = new T.ExtrudeGeometry(s, { depth, bevelEnabled: true, bevelThickness: b, bevelSize: .045, bevelOffset: -.035, bevelSegments: 8, curveSegments: 20 });
    ge.translate(0, 0, -depth / 2);
    const a = ge.attributes.position;
    for (let i = 0; i < a.count; i++) {
      const y = a.getY(i), x = a.getX(i);
      const up = Math.min(1, Math.max(0, (y - .4) / 1.25));
      const nose = Math.min(1, Math.max(0, (-x - .05) / .35)) * (y > .85 ? 1 : 0);
      a.setZ(i, a.getZ(i) * (1.25 - up * .5 - nose * .25));
    }
    ge.computeVertexNormals();
    return ge;
  }

  // Let the text and the still image paint first
  if (document.readyState === "complete") start(); else addEventListener("load", start);
})();
