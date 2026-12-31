import { useEffect, useRef } from 'react';

/**
 * Interactive 3D Extruded PK Monogram Emblem (Three.js)
 * Built directly from the geometric proportions of PK AlgoDesk Options Terminal's vector mark.
 * Matte graphite P & lower K + metallic satin Signal Orange (#E85D22) diagonal breakout slash.
 */
export default function Logo3D() {
  const hostRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = hostRef.current;
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    let disposed = false;
    let teardown: (() => void) | undefined;

    (async () => {
      try {
        const THREE = await import('three');
        if (disposed || !el) return;

        const w = el.clientWidth || 360;
        const h = el.clientHeight || 320;
        const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
        renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
        renderer.setSize(w, h);
        renderer.toneMapping = THREE.ACESFilmicToneMapping;
        renderer.toneMappingExposure = 1.1;
        el.innerHTML = '';
        el.appendChild(renderer.domElement);

        const scene = new THREE.Scene();
        const camera = new THREE.PerspectiveCamera(34, w / h, 0.1, 100);
        camera.position.set(0, 0.25, 7.6);

        // Studio lighting
        scene.add(new THREE.AmbientLight(0xffffff, 0.55));
        const key = new THREE.DirectionalLight(0xffffff, 2.2);
        key.position.set(5, 6, 7);
        scene.add(key);
        const rim = new THREE.DirectionalLight(0xe85d22, 1.8);
        rim.position.set(-5, -2, -4);
        scene.add(rim);
        const fill = new THREE.DirectionalLight(0x9ec5fe, 0.65);
        fill.position.set(-4, 4, 4);
        scene.add(fill);

        const toWorld = (x: number, y: number): [number, number] => [(x - 50) * 0.042, (50 - y) * 0.042];

        const makeExtrude = (pts: [number, number][], hole?: [number, number][], depth = 0.55) => {
          const shape = new THREE.Shape();
          pts.forEach(([x, y], i) => {
            const [wx, wy] = toWorld(x, y);
            if (i === 0) shape.moveTo(wx, wy);
            else shape.lineTo(wx, wy);
          });
          shape.closePath();
          if (hole) {
            const hp = new THREE.Path();
            hole.forEach(([x, y], i) => {
              const [wx, wy] = toWorld(x, y);
              if (i === 0) hp.moveTo(wx, wy);
              else hp.lineTo(wx, wy);
            });
            hp.closePath();
            shape.holes.push(hp);
          }
          return new THREE.ExtrudeGeometry(shape, {
            depth,
            bevelEnabled: true,
            bevelThickness: 0.06,
            bevelSize: 0.04,
            bevelSegments: 3,
          });
        };

        // Materials
        const bodyMat = new THREE.MeshStandardMaterial({ color: 0xf4f3ef, roughness: 0.28, metalness: 0.25 });
        const orangeMat = new THREE.MeshStandardMaterial({ color: 0xe85d22, roughness: 0.22, metalness: 0.45, emissive: 0x3b1202, emissiveIntensity: 0.35 });

        const group = new THREE.Group();

        // P outer (rounded via sampled curve) + hole
        const pOuter: [number, number][] = [[14, 14], [36, 14]];
        for (let a = -90; a <= 90; a += 12) {
          const r = (a * Math.PI) / 180;
          pOuter.push([36 + Math.cos(r) * 21, 34.5 + Math.sin(r) * 20.5]);
        }
        pOuter.push([23.5, 55], [23.5, 86], [14, 86]);

        const pHole: [number, number][] = [[23.5, 23.5], [35.5, 23.5]];
        for (let a = -90; a <= 90; a += 15) {
          const r = (a * Math.PI) / 180;
          pHole.push([35.5 + Math.cos(r) * 12, 34.5 + Math.sin(r) * 11]);
        }
        pHole.push([23.5, 45.5]);

        const gP = makeExtrude(pOuter, pHole);
        const gStem = makeExtrude([[46, 56], [55, 50], [55, 86], [46, 86]]);
        const gSlash = makeExtrude([[55, 44], [76.5, 14], [88, 14], [55, 59]], undefined, 0.62);
        const gLeg = makeExtrude([[60, 55], [66, 47.5], [88, 86], [77, 86]]);

        const mP = new THREE.Mesh(gP, bodyMat);
        const mStem = new THREE.Mesh(gStem, bodyMat);
        const mSlash = new THREE.Mesh(gSlash, orangeMat);
        mSlash.position.z = 0.08; // slightly stepped forward like a precision vector layer
        const mLeg = new THREE.Mesh(gLeg, bodyMat);

        group.add(mP, mStem, mSlash, mLeg);
        group.position.z = -0.26;

        // Subtle dark orbital blueprint ring behind mark
        const ringGeo = new THREE.RingGeometry(2.35, 2.38, 64);
        const ringMat = new THREE.MeshBasicMaterial({ color: 0x3b4048, side: THREE.DoubleSide, transparent: true, opacity: 0.55 });
        const ring = new THREE.Mesh(ringGeo, ringMat);
        ring.position.z = -0.5;
        group.add(ring);

        scene.add(group);

        const syncTheme = () => {
          const isLight = document.documentElement.classList.contains('light');
          bodyMat.color.setHex(isLight ? 0x1f1218 : 0xf4f3ef);
          bodyMat.roughness = isLight ? 0.36 : 0.28;
          ringMat.color.setHex(isLight ? 0x8b8682 : 0x3b4048);
        };
        syncTheme();
        window.addEventListener('pk-theme-change', syncTheme);

        let rx = 0;
        let ry = -0.25;
        const onMove = (e: PointerEvent) => {
          const rect = el.getBoundingClientRect();
          const nx = (e.clientX - rect.left) / Math.max(1, rect.width) - 0.5;
          const ny = (e.clientY - rect.top) / Math.max(1, rect.height) - 0.5;
          ry = nx * 0.85;
          rx = ny * 0.45;
        };
        el.addEventListener('pointermove', onMove);

        let t = 0;
        let last = performance.now();
        renderer.setAnimationLoop(() => {
          const now = performance.now();
          t += Math.min(0.05, (now - last) / 1000);
          last = now;
          group.rotation.y += (ry + Math.sin(t * 0.65) * 0.26 - group.rotation.y) * 0.05;
          group.rotation.x += (rx + Math.cos(t * 0.45) * 0.08 - group.rotation.x) * 0.05;
          group.position.y = Math.sin(t * 0.8) * 0.09;
          renderer.render(scene, camera);
        });

        const onResize = () => {
          if (!el) return;
          const nw = el.clientWidth || 360;
          const nh = el.clientHeight || 320;
          camera.aspect = nw / nh;
          camera.updateProjectionMatrix();
          renderer.setSize(nw, nh);
        };
        window.addEventListener('resize', onResize);

        teardown = () => {
          renderer.setAnimationLoop(null);
          el.removeEventListener('pointermove', onMove);
          window.removeEventListener('resize', onResize);
          window.removeEventListener('pk-theme-change', syncTheme);
          [gP, gStem, gSlash, gLeg, ringGeo].forEach((g) => g.dispose());
          [bodyMat, orangeMat, ringMat].forEach((m) => m.dispose());
          renderer.dispose();
        };
      } catch {
        // silent fallback
      }
    })();

    return () => {
      disposed = true;
      teardown?.();
    };
  }, []);

  return (
    <div
      className="relative h-[280px] sm:h-[320px] w-full rounded-[24px] overflow-hidden"
      style={{
        background: 'radial-gradient(ellipse 65% 65% at 50% 45%, rgba(232,93,34,0.12), transparent 72%)',
        boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.08), inset 0 0 0 var(--hair-w) var(--hair)',
      }}
    >
      <div ref={hostRef} className="h-full w-full cursor-grab active:cursor-grabbing" />
      <div className="pointer-events-none absolute bottom-3.5 inset-x-4 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.08em]" style={{ color: 'var(--fg-3)' }}>
        <span>3D Vector Emblem · PK</span>
        <span>Move cursor</span>
      </div>
    </div>
  );
}
