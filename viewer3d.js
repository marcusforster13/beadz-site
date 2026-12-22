/* Beadz: visualizador 3D das contas (página Como a Beadz cria).
   Usa three.js r128 (global THREE), GLTFLoader e RoomEnvironment (vendor/three-r128).
   Os modelos são GLB limpos, exportados dos mesmos STL que vão para a impressora: uma malha por cor, normais certas e cantos vivos. */
(function (root) {
  'use strict';
  function sombraTex() {
    const c = typeof document !== 'undefined' ? document.createElement('canvas') : null;
    if (!c || !c.getContext) {  // fora do navegador: textura em código
      const n = 64, d = new Uint8Array(n * n * 4);
      for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) {
        const r = Math.hypot(x - n / 2 + .5, y - n / 2 + .5) / (n / 2), a = Math.max(0, 1 - r); const i = (y * n + x) * 4;
        d[i] = 29; d[i + 1] = 43; d[i + 2] = 79; d[i + 3] = Math.round(255 * a * a * .5);
      }
      const t = new THREE.DataTexture(d, n, n, THREE.RGBAFormat); t.needsUpdate = true; return t;
    }
    c.width = c.height = 128; const g = c.getContext('2d'), gr = g.createRadialGradient(64, 64, 0, 64, 64, 64);
    gr.addColorStop(0, 'rgba(29,43,79,.42)'); gr.addColorStop(.55, 'rgba(29,43,79,.16)'); gr.addColorStop(1, 'rgba(29,43,79,0)');
    g.fillStyle = gr; g.fillRect(0, 0, 128, 128); return new THREE.CanvasTexture(c);
  }

  function criar(canvas, opts) {
    opts = opts || {};
    const r = new THREE.WebGLRenderer({ canvas, context: opts.context, antialias: true, alpha: true, powerPreference: 'low-power' });
    r.setPixelRatio(Math.min(2, (root.devicePixelRatio || 1)));
    r.outputEncoding = THREE.sRGBEncoding; r.toneMapping = THREE.ACESFilmicToneMapping; r.toneMappingExposure = 1.05;
    r.physicallyCorrectLights = true; r.localClippingEnabled = true;
    const scene = new THREE.Scene();
    const pm = new THREE.PMREMGenerator(r);
    scene.environment = pm.fromScene(new THREE.RoomEnvironment(), .04).texture;  // reflexos suaves de estúdio
    const cam = new THREE.PerspectiveCamera(26, 1, .05, 30); cam.position.set(0, .32, 2.7); cam.lookAt(0, -.02, 0);
    const key = new THREE.DirectionalLight(0xfff4e8, 2.2); key.position.set(-2.2, 3.2, 3.5); scene.add(key);
    const rim = new THREE.DirectionalLight(0xdff0ff, 1.4); rim.position.set(2.6, 1.6, -2.4); scene.add(rim);
    scene.add(new THREE.HemisphereLight(0xffffff, 0xbfe3fa, .55));
    const sombra = new THREE.Mesh(new THREE.PlaneGeometry(1.25, 1.25), new THREE.MeshBasicMaterial({ map: sombraTex(), transparent: true, depthWrite: false, toneMapped: false }));
    sombra.rotation.x = -Math.PI / 2; sombra.position.y = -.56; scene.add(sombra);
    const pivot = new THREE.Group(), group = new THREE.Group(); pivot.add(group); scene.add(pivot);
    const clip = new THREE.Plane(new THREE.Vector3(0, 0, -1), 10);
    const V = { r, scene, cam, pivot, group, clip, sombra, rot: -.45, vel: 0, drag: false, giro: opts.giro !== false, camada: -1, mm: [12, 12, 5], onCamada: null, pronto: false };
    const loader = new THREE.GLTFLoader();

    function montar(gltf, mm) {
      while (group.children.length) { const o = group.children.pop(); o.traverse(x => { if (x.geometry) x.geometry.dispose(); if (x.material) x.material.dispose(); }); }
      const cubo = Math.min(mm[0], mm[1], mm[2]) > 6, s = 1 / Math.max(mm[0], mm[1], mm[2]) * (cubo ? .78 : 1);  // cubo de letra é mais fundo: um pouco menor
      const obj = gltf.scene; obj.scale.setScalar(s);
      obj.traverse(o => {
        if (!o.isMesh) return;
        const m = o.material;
        m.clippingPlanes = [clip]; m.clipShadows = true; m.envMapIntensity = .9;
        if (m.metalness < .05) { m.roughness = Math.max(.42, m.roughness); }
        o.renderOrder = 1;
      });
      group.add(obj); V.mm = mm; V.zmin = -mm[2] / 2 * s; V.zmax = mm[2] / 2 * s; V.pronto = true;
    }
    V.carregar = (url, mm) => new Promise((ok, erro) => loader.load(url, g => { montar(g, mm); ok(); }, undefined, erro));
    V.carregarBuffer = (buf, mm) => new Promise((ok, erro) => loader.parse(buf, '', g => { montar(g, mm); ok(); }, erro));
    V.tamanho = (w, h) => { r.setSize(w, h, false); cam.aspect = w / h; cam.updateProjectionMatrix(); };
    V.camadas = () => { V.camada = 0; group.traverse(o => { if (o.isMesh) o.material.side = THREE.DoubleSide; }); };

    V.quadro = () => {
      if (!V.drag) { V.vel *= .94; V.rot += V.vel + (V.giro && V.camada < 0 ? .0065 : 0); }
      if (V.camada >= 0) {  // simulação da impressão: deitada como na mesa, subindo de 0,12 em 0,12 mm
        V.camada = Math.min(1, V.camada + .0045);
        group.rotation.set(-1.05, 0, 0); pivot.rotation.y = V.rot; group.position.y = -.08;
        const mm = Math.max(V.mm[0], V.mm[1], V.mm[2]), passo = .12 / mm, tot = Math.round((V.zmax - V.zmin) / passo);
        const k = Math.min(tot, Math.ceil(V.camada * 1.15 * tot)), c = V.zmin + k * passo;
        pivot.updateMatrixWorld(true);
        const n = new THREE.Vector3(0, 0, -1).transformDirection(group.matrixWorld), p = new THREE.Vector3(0, 0, c + 1e-4).applyMatrix4(group.matrixWorld);
        clip.setFromNormalAndCoplanarPoint(n, p);
        if (V.onCamada) V.onCamada(Math.max(1, k), tot, V.camada >= 1);
        if (V.camada >= 1) { V.camada = -1; group.traverse(o => { if (o.isMesh) o.material.side = THREE.FrontSide; }); }
      } else {
        group.rotation.set(0, 0, 0); group.position.y = 0; pivot.rotation.y = V.rot; clip.normal.set(0, 0, -1); clip.constant = 10;
      }
      sombra.scale.setScalar(.9 + .1 * Math.abs(Math.cos(V.rot)));
      r.render(scene, cam);
    };

    // arrastar para girar (dedo ou mouse), sem travar a rolagem vertical da página
    if (canvas.addEventListener && !opts.semToque) {
      let lx = 0, ly = 0, horiz = null;
      canvas.addEventListener('pointerdown', e => { V.drag = true; horiz = null; lx = e.clientX; ly = e.clientY; if (opts.aoTocar) opts.aoTocar(); });
      canvas.addEventListener('pointermove', e => {
        if (!V.drag) return; const dx = e.clientX - lx, dy = e.clientY - ly;
        if (horiz === null && Math.hypot(dx, dy) > 6) { horiz = Math.abs(dx) > Math.abs(dy); if (horiz && canvas.setPointerCapture) canvas.setPointerCapture(e.pointerId); }
        if (horiz) { lx = e.clientX; V.rot += dx * .012; V.vel = dx * .012; }
      });
      const up = () => { V.drag = false; }; canvas.addEventListener('pointerup', up); canvas.addEventListener('pointercancel', up);
    }
    return V;
  }
  root.BeadzViewer = { criar };
})(typeof window !== 'undefined' ? window : globalThis);
