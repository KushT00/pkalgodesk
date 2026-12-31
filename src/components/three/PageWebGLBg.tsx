import { useEffect, useRef, useState } from 'react';

export type PageBgPreset =
  | 'oi-depth'
  | 'equity-fan'
  | 'circuit-mesh'
  | 'iso-contours'
  | 'greek-waves'
  | 'grid-nodes'
  | 'horizon-rays'
  | 'carrier-wave'
  | 'footer-horizon';

interface Props {
  preset: PageBgPreset;
  forceDark?: boolean;
  subtle?: boolean;
}

/**
 * Shared lean WebGL background engine giving every main page + Footer
 * its own distinct quantitative / trading visual language.
 * - Adapts seamlessly between Dark (#141414) and Light (#F4F3EF) modes
 * - Pauses off-screen via IntersectionObserver
 * - Respects prefers-reduced-motion gracefully
 */
export default function PageWebGLBg({ preset, forceDark = false, subtle = false }: Props) {
  const hostRef = useRef<HTMLDivElement>(null);
  const [disabled, setDisabled] = useState(false);

  useEffect(() => {
    const el = hostRef.current;
    if (!el) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setDisabled(true);
      return;
    }

    let disposed = false;
    let cleanup: (() => void) | undefined;

    (async () => {
      try {
        const THREE = await import('three');
        if (disposed || !el) return;

        let width = el.clientWidth || window.innerWidth;
        let height = el.clientHeight || 460;

        const renderer = new THREE.WebGLRenderer({
          antialias: true,
          alpha: true,
          powerPreference: 'high-performance',
        });
        renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
        renderer.setSize(width, height);
        renderer.toneMapping = THREE.ACESFilmicToneMapping;
        renderer.toneMappingExposure = 1.05;
        el.innerHTML = '';
        el.appendChild(renderer.domElement);

        const scene = new THREE.Scene();
        const camera = new THREE.PerspectiveCamera(36, width / height, 0.2, 80);
        const disposables: { dispose: () => void }[] = [];
        const isLightInit = !forceDark && document.documentElement.classList.contains('light');

        let isLight = isLightInit;
        const themeCallbacks: ((light: boolean) => void)[] = [];
        let updateFn: (t: number, px: number, py: number) => void = () => {};

        const group = new THREE.Group();
        scene.add(group);

        const addFloorGrid = (y: number, size: number, divs: number, opDark = 0.28, opLight = 0.14) => {
          const g = new THREE.GridHelper(size, divs, 0x3b414b, 0x242830);
          g.position.y = y;
          const mats = Array.isArray(g.material) ? g.material : [g.material];
          mats.forEach((m) => { m.transparent = true; m.opacity = isLight ? opLight : opDark; });
          group.add(g);
          disposables.push(g.geometry, ...mats);
          themeCallbacks.push((l) => mats.forEach((m) => { m.opacity = l ? opLight : opDark; }));
          return g;
        };

        // ── PRESET 1: Options Terminal — Mirrored Call/Put OI Depth Towers ──
        if (preset === 'oi-depth') {
          camera.position.set(1.2, 3.6, 10.6);
          camera.lookAt(1.0, 0.2, -0.5);
          addFloorGrid(-1.4, 22, 18, 0.34, 0.16);

          const count = 26;
          const barGeo = new THREE.BoxGeometry(0.28, 1, 0.28);
          const putMat = new THREE.MeshBasicMaterial({ color: 0x3ea87b, transparent: true, opacity: isLight ? 0.28 : 0.36 });
          const callMat = new THREE.MeshBasicMaterial({ color: 0xe85d22, transparent: true, opacity: isLight ? 0.28 : 0.38 });
          const rimGeo = new THREE.EdgesGeometry(barGeo);
          const putRim = new THREE.LineBasicMaterial({ color: 0x6ac298, transparent: true, opacity: isLight ? 0.55 : 0.78 });
          const callRim = new THREE.LineBasicMaterial({ color: 0xf48b57, transparent: true, opacity: isLight ? 0.55 : 0.82 });
          disposables.push(barGeo, rimGeo, putMat, callMat, putRim, callRim);

          const bars: { m: import('three').Mesh; base: number; phase: number; z: number }[] = [];
          for (let i = 0; i < count; i++) {
            const x = (i - (count - 1) / 2) * 0.62 + 1.8;
            // Put side (front row, emerald)
            const mp = new THREE.Mesh(barGeo, putMat);
            mp.add(new THREE.LineSegments(rimGeo, putRim));
            mp.position.set(x, -1.4, 0.85);
            group.add(mp);
            bars.push({ m: mp, base: 0.45 + Math.exp(-Math.pow((i - 9) * 0.28, 2)) * 2.1, phase: i * 0.35, z: 0.85 });
            // Call side (back row, signal orange)
            const mc = new THREE.Mesh(barGeo, callMat);
            mc.add(new THREE.LineSegments(rimGeo, callRim));
            mc.position.set(x, -1.4, -0.85);
            group.add(mc);
            bars.push({ m: mc, base: 0.45 + Math.exp(-Math.pow((i - 16) * 0.28, 2)) * 2.35, phase: i * 0.4 + 1.2, z: -0.85 });
          }

          // Gamma Flip vertical guide plane
          const flipPts = [new THREE.Vector3(1.5, -1.4, -2.5), new THREE.Vector3(1.5, 2.2, -2.5)];
          const flipGeo = new THREE.BufferGeometry().setFromPoints(flipPts);
          const flipMat = new THREE.LineBasicMaterial({ color: 0xdfc38c, transparent: true, opacity: 0.55 });
          group.add(new THREE.Line(flipGeo, flipMat));
          disposables.push(flipGeo, flipMat);

          themeCallbacks.push((l) => {
            putMat.opacity = l ? 0.26 : 0.36;
            callMat.opacity = l ? 0.26 : 0.38;
            putRim.opacity = l ? 0.5 : 0.78;
            callRim.opacity = l ? 0.5 : 0.82;
          });

          updateFn = (t, px, py) => {
            bars.forEach((b) => {
              const h = Math.max(0.18, b.base * (0.72 + 0.28 * Math.sin(t * 0.9 + b.phase)));
              b.m.scale.y = h;
              b.m.position.y = -1.4 + h * 0.5;
            });
            group.rotation.y += (-0.28 + px * 0.16 - group.rotation.y) * 0.04;
            camera.position.y += (3.6 + py * 0.4 - camera.position.y) * 0.04;
          };
        }

        // ── PRESET 2: Algo Stack — Rising Monte-Carlo Equity Trajectory Fan ──
        else if (preset === 'equity-fan') {
          camera.position.set(0.4, 2.4, 9.6);
          camera.lookAt(0.6, 0.2, 0);
          addFloorGrid(-2.2, 24, 16, 0.26, 0.13);

          const curves: { line: import('three').Line; curve: import('three').CatmullRomCurve3; beacon: import('three').Mesh; offset: number }[] = [];
          const orbGeo = new THREE.SphereGeometry(0.08, 12, 12);
          const orbMat = new THREE.MeshBasicMaterial({ color: 0xf9a46c });
          disposables.push(orbGeo, orbMat);

          for (let c = 0; c < 11; c++) {
            const norm = c / 10;
            const pts: import('three').Vector3[] = [];
            for (let s = 0; s <= 28; s++) {
              const u = s / 28;
              const x = -7.2 + u * 14.4;
              const drift = (norm - 0.28) * u * 3.1 + Math.pow(u, 1.35) * 1.4;
              const vol = Math.sin(u * 9.5 + c * 1.4) * (0.28 + u * 0.22) + Math.cos(u * 15 - c * 0.8) * 0.12;
              const z = (c - 5) * 0.52;
              pts.push(new THREE.Vector3(x, -1.2 + drift + vol, z));
            }
            const curve = new THREE.CatmullRomCurve3(pts);
            const geo = new THREE.BufferGeometry().setFromPoints(curve.getPoints(80));
            const color = c === 7 ? 0xe85d22 : c >= 5 ? 0x5cc494 : 0x4795f5;
            const mat = new THREE.LineBasicMaterial({ color, transparent: true, opacity: c === 7 ? 0.92 : isLight ? 0.34 : 0.48 });
            const line = new THREE.Line(geo, mat);
            group.add(line);
            const beacon = new THREE.Mesh(orbGeo, c === 7 ? orbMat : new THREE.MeshBasicMaterial({ color, transparent: true, opacity: 0.72 }));
            group.add(beacon);
            disposables.push(geo, mat, beacon.material as import('three').Material);
            curves.push({ line, curve, beacon, offset: c * 0.13 });
          }

          updateFn = (t, px, py) => {
            curves.forEach((item, idx) => {
              item.line.position.y = Math.sin(t * 0.65 + idx * 0.45) * 0.08;
              const u = (t * 0.14 + item.offset) % 1;
              item.curve.getPointAt(u, item.beacon.position);
              item.beacon.position.y += item.line.position.y;
            });
            group.rotation.y += (-0.18 + px * 0.14 - group.rotation.y) * 0.04;
            group.rotation.x += (py * 0.06 - group.rotation.x) * 0.04;
          };
        }

        // ── PRESET 3: Custom Algos — Low-Latency Circuit Packet Lattice ──
        else if (preset === 'circuit-mesh') {
          camera.position.set(0, 3.8, 10.2);
          camera.lookAt(0, 0, 0);

          const nodePositions: import('three').Vector3[] = [];
          for (let r = -2; r <= 2; r++) {
            for (let c = -4; c <= 4; c++) {
              nodePositions.push(new THREE.Vector3(c * 1.9 + (r % 2 === 0 ? 0 : 0.95), Math.sin(c * 0.7 + r) * 0.35, r * 1.65));
            }
          }
          const nGeo = new THREE.BufferGeometry().setFromPoints(nodePositions);
          const nMat = new THREE.PointsMaterial({ color: 0x6ac298, size: 0.18, transparent: true, opacity: isLight ? 0.55 : 0.8 });
          group.add(new THREE.Points(nGeo, nMat));
          disposables.push(nGeo, nMat);

          const segs: import('three').Vector3[] = [];
          const edges: [import('three').Vector3, import('three').Vector3][] = [];
          for (let i = 0; i < nodePositions.length; i++) {
            for (let j = i + 1; j < nodePositions.length; j++) {
              if (nodePositions[i].distanceTo(nodePositions[j]) < 2.25) {
                segs.push(nodePositions[i], nodePositions[j]);
                edges.push([nodePositions[i], nodePositions[j]]);
              }
            }
          }
          const lGeo = new THREE.BufferGeometry().setFromPoints(segs);
          const lMat = new THREE.LineBasicMaterial({ color: 0x4b5563, transparent: true, opacity: isLight ? 0.25 : 0.38 });
          group.add(new THREE.LineSegments(lGeo, lMat));
          disposables.push(lGeo, lMat);

          const pGeo = new THREE.SphereGeometry(0.08, 10, 10);
          const pMat = new THREE.MeshBasicMaterial({ color: 0xf48b57 });
          const pulses = Array.from({ length: 14 }, (_, k) => {
            const m = new THREE.Mesh(pGeo, pMat);
            group.add(m);
            return { m, edgeIdx: (k * 7) % edges.length, speed: 0.45 + (k % 4) * 0.14, offset: k * 0.2 };
          });
          disposables.push(pGeo, pMat);

          updateFn = (t, px, py) => {
            pulses.forEach((p) => {
              const [a, b] = edges[p.edgeIdx];
              const u = (t * p.speed + p.offset) % 1;
              p.m.position.lerpVectors(a, b, u);
            });
            group.rotation.y += (px * 0.14 + Math.sin(t * 0.18) * 0.06 - group.rotation.y) * 0.03;
            group.rotation.x += (0.28 + py * 0.08 - group.rotation.x) * 0.03;
          };
        }

        // ── PRESET 4: Research — Topographic Iso-IV Contours ──
        else if (preset === 'iso-contours') {
          camera.position.set(0, 5.2, 8.8);
          camera.lookAt(0, -0.3, 0);

          const ringGroup: import('three').Line[] = [];
          for (let r = 0; r < 14; r++) {
            const pts: import('three').Vector3[] = [];
            const rad = 1.1 + r * 0.62;
            for (let s = 0; s <= 72; s++) {
              const a = (s / 72) * Math.PI * 2;
              const warp = 1 + 0.18 * Math.sin(a * 3 + r * 0.4) + 0.1 * Math.cos(a * 5 - r * 0.25);
              pts.push(new THREE.Vector3(Math.cos(a) * rad * warp * 1.45, r * 0.12 - 0.8, Math.sin(a) * rad * warp * 0.72));
            }
            const g = new THREE.BufferGeometry().setFromPoints(pts);
            const col = r < 5 ? 0xe85d22 : r < 10 ? 0x3b8f6b : 0x4795f5;
            const m = new THREE.LineBasicMaterial({ color: col, transparent: true, opacity: (1 - r / 17) * (isLight ? 0.42 : 0.6) });
            const line = new THREE.Line(g, m);
            line.position.x = 2.6;
            group.add(line);
            ringGroup.push(line);
            disposables.push(g, m);
          }

          updateFn = (t, px, py) => {
            ringGroup.forEach((l, i) => {
              l.position.y = Math.sin(t * 0.55 - i * 0.32) * 0.18;
              l.rotation.y = Math.sin(t * 0.15 + i * 0.08) * 0.08;
            });
            group.rotation.x += (py * 0.08 - group.rotation.x) * 0.03;
            group.rotation.y += (px * 0.1 - group.rotation.y) * 0.03;
          };
        }

        // ── PRESET 5: Learn — Harmonic Greeks Ribbons ──
        else if (preset === 'greek-waves') {
          camera.position.set(0, 1.8, 9.2);
          camera.lookAt(0, 0, 0);

          const waves: { l: import('three').Line; base: Float32Array; p: number; amp: number }[] = [];
          [0xe85d22, 0x3ea87b, 0x4795f5, 0x8e7de8].forEach((col, wi) => {
            const pts: number[] = [];
            for (let i = 0; i <= 90; i++) {
              const x = -8.5 + (i / 90) * 17;
              pts.push(x, 0, (wi - 1.5) * 1.15);
            }
            const geo = new THREE.BufferGeometry();
            const arr = new Float32Array(pts);
            geo.setAttribute('position', new THREE.BufferAttribute(arr, 3));
            const mat = new THREE.LineBasicMaterial({ color: col, transparent: true, opacity: isLight ? 0.52 : 0.72 });
            const l = new THREE.Line(geo, mat);
            group.add(l);
            disposables.push(geo, mat);
            waves.push({ l, base: arr.slice(), p: wi * 1.1, amp: 1.05 - wi * 0.12 });
          });

          updateFn = (t, px, py) => {
            waves.forEach((w, wi) => {
              const attr = w.l.geometry.attributes.position as import('three').BufferAttribute;
              for (let i = 0; i < attr.count; i++) {
                const x = attr.getX(i);
                const env = Math.exp(-Math.pow(x * 0.17, 2));
                const y = Math.sin(x * (0.65 + wi * 0.18) + t * 0.75 + w.p) * w.amp * env;
                attr.setY(i, y);
              }
              attr.needsUpdate = true;
            });
            group.rotation.y += (px * 0.12 - group.rotation.y) * 0.03;
            group.rotation.x += (0.14 + py * 0.06 - group.rotation.x) * 0.03;
          };
        }

        // ── PRESET 6: About — 12×12 Coordinate Blueprint Constellation ──
        else if (preset === 'grid-nodes') {
          camera.position.set(0, 1.5, 9.5);
          addFloorGrid(-2.1, 20, 12, 0.36, 0.16);
          const pts: number[] = [];
          for (let i = 0; i < 90; i++) {
            pts.push((Math.random() - 0.5) * 14, (Math.random() - 0.2) * 5, (Math.random() - 0.5) * 7);
          }
          const geo = new THREE.BufferGeometry();
          geo.setAttribute('position', new THREE.Float32BufferAttribute(pts, 3));
          const mat = new THREE.PointsMaterial({ color: 0xe85d22, size: 0.13, transparent: true, opacity: isLight ? 0.45 : 0.72 });
          const cloud = new THREE.Points(geo, mat);
          group.add(cloud);
          disposables.push(geo, mat);

          updateFn = (t, px, py) => {
            cloud.rotation.y = t * 0.045;
            group.rotation.y += (px * 0.15 - group.rotation.y) * 0.03;
            group.rotation.x += (py * 0.07 - group.rotation.x) * 0.03;
          };
        }

        // ── PRESET 7: Roadmap — Forward Trajectory Rays ──
        else if (preset === 'horizon-rays') {
          camera.position.set(0, 1.8, 9.5);
          const segs: import('three').Vector3[] = [];
          for (let i = -8; i <= 8; i++) {
            segs.push(new THREE.Vector3(i * 0.55, -2.5, 3.8), new THREE.Vector3(i * 1.65, 2.2, -9));
          }
          const geo = new THREE.BufferGeometry().setFromPoints(segs);
          const mat = new THREE.LineBasicMaterial({ color: 0xe85d22, transparent: true, opacity: isLight ? 0.22 : 0.36 });
          group.add(new THREE.LineSegments(geo, mat));
          disposables.push(geo, mat);

          const mGeo = new THREE.SphereGeometry(0.11, 12, 12);
          const mMat = new THREE.MeshBasicMaterial({ color: 0x6ac298 });
          const dots = [-4, -1.8, 0.4, 2.6, 4.8].map((x, i) => {
            const m = new THREE.Mesh(mGeo, mMat);
            m.position.set(x, -1.2 + i * 0.5, 1.5 - i * 1.6);
            group.add(m);
            return m;
          });
          disposables.push(mGeo, mMat);

          updateFn = (t, px, py) => {
            dots.forEach((d, i) => { d.position.y = -1.2 + i * 0.5 + Math.sin(t * 1.1 + i) * 0.16; });
            group.rotation.y += (px * 0.16 - group.rotation.y) * 0.03;
            group.rotation.x += (py * 0.07 - group.rotation.x) * 0.03;
          };
        }

        // ── PRESET 8: Connect — Carrier Pulse Plane ──
        else if (preset === 'carrier-wave') {
          camera.position.set(0, 3.2, 8.8);
          camera.lookAt(0, -0.3, 0);
          const geo = new THREE.PlaneGeometry(16, 8, 36, 18);
          geo.rotateX(-Math.PI / 2);
          const mat = new THREE.MeshBasicMaterial({ color: 0xe85d22, wireframe: true, transparent: true, opacity: isLight ? 0.14 : 0.24 });
          const mesh = new THREE.Mesh(geo, mat);
          mesh.position.y = -0.8;
          group.add(mesh);
          disposables.push(geo, mat);

          updateFn = (t, px, py) => {
            const attr = geo.attributes.position as import('three').BufferAttribute;
            for (let i = 0; i < attr.count; i++) {
              const x = attr.getX(i);
              const z = attr.getZ(i);
              attr.setY(i, Math.sin(Math.hypot(x * 0.55, z * 0.7) * 1.3 - t * 1.3) * 0.48);
            }
            attr.needsUpdate = true;
            group.rotation.y += (px * 0.12 - group.rotation.y) * 0.03;
            group.rotation.x += (py * 0.05 - group.rotation.x) * 0.03;
          };
        }

        // ── PRESET 9: Footer Horizon Grid + Quiet Starfield ──
        else {
          camera.position.set(0, 2.2, 8.5);
          camera.lookAt(0, -0.6, -4);
          const grid = new THREE.GridHelper(32, 24, 0xe85d22, 0x262b31);
          grid.position.y = -1.6;
          const mats = Array.isArray(grid.material) ? grid.material : [grid.material];
          mats.forEach((m, idx) => { m.transparent = true; m.opacity = idx === 0 ? 0.18 : 0.26; });
          group.add(grid);
          disposables.push(grid.geometry, ...mats);

          const spPts: number[] = [];
          for (let i = 0; i < 75; i++) {
            spPts.push((Math.random() - 0.5) * 20, Math.random() * 4.5 - 1.1, -Math.random() * 14);
          }
          const spGeo = new THREE.BufferGeometry();
          spGeo.setAttribute('position', new THREE.Float32BufferAttribute(spPts, 3));
          const spMat = new THREE.PointsMaterial({ color: 0xf48b57, size: 0.09, transparent: true, opacity: 0.45 });
          const stars = new THREE.Points(spGeo, spMat);
          group.add(stars);
          disposables.push(spGeo, spMat);

          updateFn = (t) => {
            grid.position.z = (t * 0.45) % (32 / 24);
            stars.rotation.y = Math.sin(t * 0.06) * 0.06;
          };
        }

        // Pointer + Scroll + Theme + Visibility
        let px = 0;
        let py = 0;
        let scrollP = 0;
        const onMove = (e: PointerEvent) => {
          px = e.clientX / Math.max(1, window.innerWidth) - 0.5;
          py = e.clientY / Math.max(1, window.innerHeight) - 0.5;
        };
        const onScroll = () => {
          const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
          scrollP = Math.max(0, Math.min(1, window.scrollY / max));
        };
        window.addEventListener('pointermove', onMove, { passive: true });
        window.addEventListener('scroll', onScroll, { passive: true });
        onScroll();

        const syncTheme = () => {
          isLight = !forceDark && document.documentElement.classList.contains('light');
          themeCallbacks.forEach((cb) => cb(isLight));
        };
        window.addEventListener('pk-theme-change', syncTheme);

        let inView = true;
        const io = new IntersectionObserver((ents) => { inView = ents[0]?.isIntersecting ?? true; }, { threshold: 0.01 });
        io.observe(el);

        const onResize = () => {
          if (!el) return;
          width = el.clientWidth || window.innerWidth;
          height = el.clientHeight || 460;
          camera.aspect = width / height;
          camera.updateProjectionMatrix();
          renderer.setSize(width, height);
        };
        window.addEventListener('resize', onResize);

        let elapsed = 0;
        let smoothScroll = 0;
        let last = performance.now();
        const baseCamZ = camera.position.z;
        const animate = () => {
          const now = performance.now();
          elapsed += Math.min(0.05, (now - last) / 1000);
          last = now;
          if (!inView) return;
          smoothScroll += (scrollP - smoothScroll) * 0.06;
          updateFn(elapsed + smoothScroll * 1.9, px + smoothScroll * 0.25, py - smoothScroll * 0.14);
          group.position.y = -smoothScroll * 0.65;
          camera.position.z = baseCamZ - smoothScroll * 1.45;
          renderer.render(scene, camera);
        };
        renderer.setAnimationLoop(animate);

        cleanup = () => {
          renderer.setAnimationLoop(null);
          io.disconnect();
          window.removeEventListener('pointermove', onMove);
          window.removeEventListener('scroll', onScroll);
          window.removeEventListener('resize', onResize);
          window.removeEventListener('pk-theme-change', syncTheme);
          disposables.forEach((d) => d.dispose());
          renderer.dispose();
        };
      } catch {
        setDisabled(true);
      }
    })();

    return () => {
      disposed = true;
      cleanup?.();
    };
  }, [preset, forceDark]);

  if (disabled) return null;

  return (
    <div
      className={`pk-hero-canvas-wrap absolute inset-0 overflow-hidden pointer-events-none ${subtle ? 'opacity-65' : ''}`}
      aria-hidden="true"
    >
      <div ref={hostRef} className="absolute inset-0 h-full w-full" />
      <div
        className="absolute inset-0"
        style={{
          background: forceDark
            ? 'linear-gradient(180deg, rgba(20,20,20,0.88) 0%, rgba(20,20,20,0.52) 48%, rgba(20,20,20,0.85) 100%)'
            : 'linear-gradient(90deg, var(--bg) 0%, transparent 45%, transparent 82%, var(--bg) 100%)',
          opacity: forceDark ? 0.85 : 0.72,
        }}
      />
    </div>
  );
}
