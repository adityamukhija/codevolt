/* ============================================================
   CodeVolt 3D — electric data-network background.
   Energy core + live plexus + traveling sparks + lightning,
   all reactive to scroll velocity ("charging").
   window.initScene(canvas, { mode:'full'|'light', heroX })
   ============================================================ */
(function () {
  const TEAL = 0x3d7eff;
  const PURPLE = 0x46e0ff;
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  window.initScene = function (canvas, opts) {
    opts = opts || {};
    const mode = opts.mode || 'full';
    if (!window.THREE) return;

    let W = window.innerWidth, H = window.innerHeight;
    const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
    renderer.setSize(W, H);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setClearColor(0x000000, 0);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(60, W / H, 0.1, 100);
    const CX = opts.heroX != null ? opts.heroX : 2.25;
    camera.position.set(0, 0, reduced ? 6 : 1.8);

    scene.add(new THREE.AmbientLight(0xffffff, 0.3));
    const dl = new THREE.DirectionalLight(TEAL, 2.6); dl.position.set(3, 4, 3); scene.add(dl);
    const dl2 = new THREE.DirectionalLight(PURPLE, 1.8); dl2.position.set(-4, -2, 2); scene.add(dl2);

    const core = { mesh: null, wire: null };
    const center = new THREE.Vector3(CX, 0, 0);
    const bolts = [], pulses = [], sparks = [];
    let nodes = [], nodePts = null, npBuf = null, lineGeo = null, lineMat = null, linePos = null, edges = [];

    if (mode === 'full') {
      const cGeo = new THREE.IcosahedronGeometry(0.95, 1);
      core.mesh = new THREE.Mesh(cGeo, new THREE.MeshStandardMaterial({
        color: 0x0a1326, metalness: 0.9, roughness: 0.18, emissive: 0x06243f, emissiveIntensity: 0.6
      }));
      core.mesh.position.copy(center); scene.add(core.mesh);
      core.wire = new THREE.Mesh(cGeo, new THREE.MeshBasicMaterial({ color: TEAL, wireframe: true, transparent: true, opacity: 0.28 }));
      core.wire.position.copy(center); core.wire.scale.setScalar(1.05); scene.add(core.wire);

      const N = 60;
      for (let i = 0; i < N; i++) {
        const dir = new THREE.Vector3((Math.random() - 0.5), (Math.random() - 0.5), (Math.random() - 0.5)).normalize();
        nodes.push({
          p: center.clone().add(dir.multiplyScalar(1.2 + Math.random() * 2.1)),
          v: new THREE.Vector3((Math.random() - 0.5) * 0.004, (Math.random() - 0.5) * 0.004, (Math.random() - 0.5) * 0.004)
        });
      }
      npBuf = new Float32Array(N * 3);
      const npGeo = new THREE.BufferGeometry();
      npGeo.setAttribute('position', new THREE.BufferAttribute(npBuf, 3));
      nodePts = new THREE.Points(npGeo, new THREE.PointsMaterial({ color: PURPLE, size: 0.07, transparent: true, opacity: 0.9 }));
      scene.add(nodePts);

      const MAXSEG = N * 7;
      linePos = new Float32Array(MAXSEG * 2 * 3);
      lineGeo = new THREE.BufferGeometry();
      lineGeo.setAttribute('position', new THREE.BufferAttribute(linePos, 3));
      lineMat = new THREE.LineBasicMaterial({ color: TEAL, transparent: true, opacity: 0.3 });
      scene.add(new THREE.LineSegments(lineGeo, lineMat));

      for (let i = 0; i < 7; i++) {
        const s = new THREE.Mesh(new THREE.SphereGeometry(0.05, 8, 8),
          new THREE.MeshBasicMaterial({ color: 0xbfeaff, transparent: true, opacity: 0.9 }));
        scene.add(s); sparks.push({ mesh: s, a: 0, b: 0, t: 1, sp: 0.012 });
      }

      for (let i = 0; i < 3; i++) {
        const m = new THREE.LineBasicMaterial({ color: i % 2 ? PURPLE : TEAL, transparent: true, opacity: 0 });
        const ln = new THREE.Line(new THREE.BufferGeometry(), m);
        ln.userData = { next: Math.random() * 1.6, on: false, life: 0 };
        scene.add(ln); bolts.push(ln);
      }

      for (let i = 0; i < 2; i++) {
        const r = new THREE.Mesh(new THREE.TorusGeometry(0.5, 0.012, 8, 80),
          new THREE.MeshBasicMaterial({ color: i ? PURPLE : TEAL, transparent: true, opacity: 0 }));
        r.position.copy(center); r.rotation.x = Math.PI / 2.1;
        r.userData = { t: i * 1.5 }; scene.add(r); pulses.push(r);
      }
    } else {
      const g = new THREE.IcosahedronGeometry(1.2, 1);
      core.mesh = new THREE.Mesh(g, new THREE.MeshStandardMaterial({ color: 0x0a1326, metalness: 0.9, roughness: 0.25 }));
      core.mesh.position.set(CX, 0.2, -1); scene.add(core.mesh);
      core.wire = new THREE.Mesh(g, new THREE.MeshBasicMaterial({ color: TEAL, wireframe: true, transparent: true, opacity: 0.18 }));
      core.wire.position.copy(core.mesh.position); scene.add(core.wire);
    }

    const pN = mode === 'full' ? 850 : 500;
    const pBuf = new Float32Array(pN * 3);
    for (let i = 0; i < pN; i++) {
      pBuf[i * 3] = (Math.random() - 0.5) * 26;
      pBuf[i * 3 + 1] = (Math.random() - 0.5) * 16;
      pBuf[i * 3 + 2] = (Math.random() - 0.5) * 13 - 3;
    }
    const pGeo = new THREE.BufferGeometry();
    pGeo.setAttribute('position', new THREE.BufferAttribute(pBuf, 3));
    const points = new THREE.Points(pGeo, new THREE.PointsMaterial({ color: 0x2a3a55, size: 0.02, transparent: true, opacity: 0.8 }));
    scene.add(points);

    let tx = 0, ty = 0;
    window.addEventListener('mousemove', (e) => {
      tx = (e.clientX / window.innerWidth - 0.5) * 0.7;
      ty = -(e.clientY / window.innerHeight - 0.5) * 0.45;
    });
    let scrollY = 0, lastScroll = 0, energy = 0;
    window.addEventListener('scroll', () => { scrollY = window.scrollY; }, { passive: true });

    const randPoint = () => new THREE.Vector3(
      CX + (Math.random() - 0.5) * 3.6, (Math.random() - 0.5) * 3.2, (Math.random() - 0.5) * 2.2);
    const jagged = (a, b, seg) => {
      const pts = [];
      for (let i = 0; i <= seg; i++) {
        const p = a.clone().lerp(b, i / seg);
        if (i > 0 && i < seg) { p.x += (Math.random() - 0.5) * 0.55; p.y += (Math.random() - 0.5) * 0.55; p.z += (Math.random() - 0.5) * 0.55; }
        pts.push(p);
      }
      return pts;
    };

    function rebuildLines() {
      let s = 0; edges = [];
      const N = nodes.length, cap = linePos.length / 6;
      for (let i = 0; i < N; i++) {
        for (let j = i + 1; j < N; j++) {
          if (s >= cap) break;
          const a = nodes[i].p, b = nodes[j].p;
          if (a.distanceToSquared(b) < 2.25) {
            linePos[s * 6] = a.x; linePos[s * 6 + 1] = a.y; linePos[s * 6 + 2] = a.z;
            linePos[s * 6 + 3] = b.x; linePos[s * 6 + 4] = b.y; linePos[s * 6 + 5] = b.z;
            s++; edges.push([i, j]);
          }
        }
      }
      lineGeo.setDrawRange(0, s * 2);
      lineGeo.attributes.position.needsUpdate = true;
    }

    let t = 0, raf, frame = 0;
    function animate() {
      raf = requestAnimationFrame(animate);
      t += reduced ? 0.003 : 0.01; frame++;

      const vel = Math.abs(scrollY - lastScroll);
      lastScroll += (scrollY - lastScroll) * 0.25;
      energy += (Math.min(vel * 0.012, 1) - energy) * 0.08;

      if (mode === 'full') {
        core.mesh.rotation.x += 0.003; core.mesh.rotation.y += 0.005;
        core.wire.rotation.copy(core.mesh.rotation);
        core.wire.material.opacity = 0.2 + (Math.sin(t * 3) * 0.5 + 0.5) * 0.18 + energy * 0.4;
        core.wire.scale.setScalar(1.05 + energy * 0.12);
        const fy = Math.sin(t * 0.7) * 0.12; core.mesh.position.y = fy; core.wire.position.y = fy;

        const N = nodes.length;
        for (let i = 0; i < N; i++) {
          const nd = nodes[i];
          nd.p.addScaledVector(nd.v, 1 + energy * 2.5);
          const off = nd.p.clone().sub(center);
          if (off.length() > 3.5) { nd.v.reflect(off.normalize()); }
          npBuf[i * 3] = nd.p.x; npBuf[i * 3 + 1] = nd.p.y; npBuf[i * 3 + 2] = nd.p.z;
        }
        nodePts.geometry.attributes.position.needsUpdate = true;
        if (frame % 5 === 0) rebuildLines();
        lineMat.opacity = 0.22 + energy * 0.55;

        sparks.forEach((s) => {
          if (s.t >= 1) {
            if (edges.length) { const e = edges[(Math.random() * edges.length) | 0]; s.a = e[0]; s.b = e[1]; }
            s.t = 0; s.sp = 0.012 + Math.random() * 0.02;
          }
          s.t = Math.min(1, s.t + s.sp + energy * 0.03);
          if (nodes[s.a] && nodes[s.b]) s.mesh.position.lerpVectors(nodes[s.a].p, nodes[s.b].p, s.t);
          s.mesh.material.opacity = Math.sin(s.t * Math.PI) * 0.95;
        });

        bolts.forEach((b) => {
          if (!b.userData.on) {
            b.userData.next -= 0.016 + energy * 0.06;
            if (b.userData.next <= 0) {
              b.geometry.setFromPoints(jagged(randPoint(), randPoint(), 9));
              b.userData.on = true; b.userData.life = 0.16 + Math.random() * 0.14;
            }
          } else {
            b.userData.life -= 0.016;
            b.material.opacity = reduced ? 0.5 : 0.25 + Math.random() * 0.7;
            if (b.userData.life <= 0) { b.userData.on = false; b.material.opacity = 0; b.userData.next = (0.6 + Math.random() * 2.2) * (1 - energy * 0.55); }
          }
        });
        pulses.forEach((p) => {
          p.userData.t += 0.012 + energy * 0.025;
          const k = (p.userData.t % 3) / 3;
          p.scale.setScalar(0.35 + k * 4.2);
          p.material.opacity = (1 - k) * 0.45;
        });
      } else {
        core.mesh.rotation.x += 0.0015; core.mesh.rotation.y += 0.003;
        core.wire.rotation.copy(core.mesh.rotation);
        core.mesh.position.y = 0.2 + Math.sin(t * 0.5) * 0.18;
        core.wire.position.y = core.mesh.position.y;
      }

      points.rotation.y += 0.0004;
      camera.position.z += (5 - camera.position.z) * 0.03;
      camera.position.x += (tx - camera.position.x) * 0.05;
      camera.position.y += (ty - scrollY * 0.0006 - camera.position.y) * 0.05;
      camera.lookAt(0, 0, 0);
      renderer.render(scene, camera);
    }
    animate();

    document.addEventListener('visibilitychange', () => {
      if (document.hidden) cancelAnimationFrame(raf); else animate();
    });
    window.addEventListener('resize', () => {
      W = window.innerWidth; H = window.innerHeight;
      camera.aspect = W / H; camera.updateProjectionMatrix(); renderer.setSize(W, H);
    });
  };
})();
