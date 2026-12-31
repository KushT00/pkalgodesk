import { useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Pause, Play, Layers } from 'lucide-react';
import { playPulse } from '@/lib/sound';

interface HorizonBucket {
  code: string;
  title: string;
  dte: string;
  role: string;
  desc: string;
  thetaLevel: number; // 0..100
  gammaLevel: number; // 0..100
  hedgeOverlap: string;
  rollConcept: string;
  colorHex: number;
  accentHex: string;
}

const BUCKETS: HorizonBucket[] = [
  {
    code: 'W0',
    title: 'Current Weekly',
    dte: '0–4 DTE',
    role: 'Tactical Intraday Balancing',
    desc: 'Pairs adaptive trend participation with mean-reversion oscillators while strict intraday risk gates cap tail drift.',
    thetaLevel: 96,
    gammaLevel: 92,
    hedgeOverlap: 'Protected by W1/W2 outer wings',
    rollConcept: 'Unwinds before terminal pinning zone; hands baton smoothly to W1.',
    colorHex: 0xe85d22,
    accentHex: 'var(--accent-ink)',
  },
  {
    code: 'W1',
    title: 'Next Weekly',
    dte: '5–11 DTE',
    role: 'Near-Term Theta Engine',
    desc: 'Progressively hedged positions positioned away from spot noise, stepping cleanly into W0 as time compresses.',
    thetaLevel: 76,
    gammaLevel: 66,
    hedgeOverlap: 'Cross-margined with W2 stabilizers',
    rollConcept: 'Promotes to W0 on weekly cycle roll while W2 fills W1.',
    colorHex: 0x3b8f6b,
    accentHex: 'var(--up)',
  },
  {
    code: 'W2',
    title: 'Week +2',
    dte: '12–18 DTE',
    role: 'Core Decay Layer',
    desc: 'Balances steady time decay against calmer gamma sensitivity so routine market swings remain absorbable.',
    thetaLevel: 60,
    gammaLevel: 44,
    hedgeOverlap: 'Anchored by M1 structural core',
    rollConcept: 'Harvests sweet-spot decay before acceleration turns volatile.',
    colorHex: 0x2e7d5b,
    accentHex: 'var(--up)',
  },
  {
    code: 'W3',
    title: 'Week +3',
    dte: '19–25 DTE',
    role: 'Event Stabilizer',
    desc: 'Dampens short-gamma spikes and smooths equity curves during macro announcements, RBI weeks, or gap opens.',
    thetaLevel: 46,
    gammaLevel: 32,
    hedgeOverlap: 'Bridges weekly flow into monthly book',
    rollConcept: 'Steps inward gradually as weekly liquidity builds.',
    colorHex: 0x3d8db0,
    accentHex: 'var(--info)',
  },
  {
    code: 'M1',
    title: 'Monthly Anchor',
    dte: '26–38 DTE',
    role: 'Structural Core',
    desc: 'Deep-liquidity monthly contracts providing capital efficiency, tighter bid-ask spreads, and lower slippage drag.',
    thetaLevel: 34,
    gammaLevel: 24,
    hedgeOverlap: 'Backbone offsetting near-term convexity',
    rollConcept: 'Re-centered cyclically as M2 absorbs far-dated liquidity.',
    colorHex: 0x4795f5,
    accentHex: 'var(--info)',
  },
  {
    code: 'M2',
    title: 'Next Monthly',
    dte: '39–65 DTE',
    role: 'Continuous Pipeline',
    desc: 'Queues future margin & hedge inventory ahead of rollover so the portfolio never hits a single-expiry cliff.',
    thetaLevel: 22,
    gammaLevel: 15,
    hedgeOverlap: 'Tail-risk buffer & continuity queue',
    rollConcept: 'Continuously feeds M1 — eliminating binary reset risk.',
    colorHex: 0x7b6be0,
    accentHex: 'var(--violet)',
  },
];

function createRoundedSlabShape(w: number, h: number, r: number, THREE: typeof import('three')) {
  const s = new THREE.Shape();
  const x = -w / 2;
  const y = -h / 2;
  s.moveTo(x + r, y);
  s.lineTo(x + w - r, y);
  s.quadraticCurveTo(x + w, y, x + w, y + r);
  s.lineTo(x + w, y + h - r);
  s.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  s.lineTo(x + r, y + h);
  s.quadraticCurveTo(x, y + h, x, y + h - r);
  s.lineTo(x, y + r);
  s.quadraticCurveTo(x, y, x + r, y);
  return s;
}

export default function ExpiryMatrix3D() {
  const hostRef = useRef<HTMLDivElement>(null);
  const labelRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const activeRef = useRef(0);
  const hoveredRef = useRef(-1);

  const [active, setActive] = useState(0);
  const [autoPlay, setAutoPlay] = useState(true);
  const [fallback, setFallback] = useState(false);

  useEffect(() => {
    activeRef.current = active;
  }, [active]);

  useEffect(() => {
    if (!autoPlay) return;
    const id = window.setInterval(() => {
      setActive((prev) => (prev + 1) % BUCKETS.length);
    }, 4200);
    return () => window.clearInterval(id);
  }, [autoPlay]);

  useEffect(() => {
    const el = hostRef.current;
    if (!el) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setFallback(true);
      return;
    }

    let disposed = false;
    let teardown: (() => void) | undefined;

    (async () => {
      try {
        const THREE = await import('three');
        if (disposed || !el) return;

        let width = el.clientWidth || 640;
        let height = el.clientHeight || 420;

        const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' });
        renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
        renderer.setSize(width, height);
        renderer.toneMapping = THREE.ACESFilmicToneMapping;
        renderer.toneMappingExposure = 1.12;
        el.innerHTML = '';
        el.appendChild(renderer.domElement);

        const scene = new THREE.Scene();

        const camera = new THREE.PerspectiveCamera(34, width / height, 0.1, 100);
        camera.position.set(6.8, 4.9, 8.2);
        camera.lookAt(0, 0.1, 0);

        // Studio Lighting
        const hemi = new THREE.HemisphereLight(0xf6f5f0, 0x1a1c20, 1.15);
        scene.add(hemi);
        const keyLight = new THREE.DirectionalLight(0xfff1e4, 1.9);
        keyLight.position.set(6, 9, 7);
        scene.add(keyLight);
        const rimLight = new THREE.DirectionalLight(0x6ac298, 1.1);
        rimLight.position.set(-7, 4, -5);
        scene.add(rimLight);
        const activeGlowLight = new THREE.PointLight(0xe85d22, 3.2, 8);
        scene.add(activeGlowLight);

        const root = new THREE.Group();
        scene.add(root);

        // Subtle Blueprint Base Grid
        const gridHelper = new THREE.GridHelper(13, 16, 0x3b414b, 0x242830);
        gridHelper.position.y = -1.65;
        const gridMats = Array.isArray(gridHelper.material) ? gridHelper.material : [gridHelper.material];
        gridMats.forEach((m) => {
          m.transparent = true;
          m.opacity = 0.42;
        });
        root.add(gridHelper);

        // Diagonal Timeline Rail Spine
        const startPt = new THREE.Vector3(-4.0, -1.35, 1.95);
        const endPt = new THREE.Vector3(4.0, -1.35, -1.95);
        const railGeo = new THREE.TubeGeometry(new THREE.LineCurve3(startPt, endPt), 8, 0.025, 8, false);
        const railMat = new THREE.MeshBasicMaterial({ color: 0xe85d22, transparent: true, opacity: 0.48 });
        root.add(new THREE.Mesh(railGeo, railMat));

        // Build 6 Architectural Beveled Slabs with Theta Ribbons & Strike Bars
        const slabShape = createRoundedSlabShape(1.52, 2.55, 0.16, THREE);
        const slabGeo = new THREE.ExtrudeGeometry(slabShape, {
          depth: 0.1,
          bevelEnabled: true,
          bevelThickness: 0.025,
          bevelSize: 0.025,
          bevelSegments: 2,
        });
        slabGeo.rotateX(-Math.PI / 2);
        slabGeo.translate(0, -0.05, 0);

        const rimGeo = new THREE.EdgesGeometry(slabGeo, 24);
        const barGeo = new THREE.BoxGeometry(0.11, 1, 0.11);
        const hitTargets: import('three').Mesh[] = [];
        const disposables: { dispose: () => void }[] = [slabGeo, rimGeo, barGeo, railGeo, railMat];

        interface SlabItem {
          group: import('three').Group;
          bodyMat: import('three').MeshPhysicalMaterial;
          rimMat: import('three').LineBasicMaterial;
          curveMat: import('three').MeshBasicMaterial;
          barMat: import('three').MeshStandardMaterial;
          pillarMat: import('three').MeshBasicMaterial;
          basePos: import('three').Vector3;
          labelAnchor: import('three').Vector3;
        }

        const slabs: SlabItem[] = [];
        const spacing = 1.48;

        BUCKETS.forEach((b, i) => {
          const offset = i - (BUCKETS.length - 1) / 2;
          const bx = offset * spacing * 0.92;
          const bz = -offset * 0.48;
          const by = -0.35 + i * 0.22;

          const g = new THREE.Group();
          g.position.set(bx, by, bz);

          const bodyMat = new THREE.MeshPhysicalMaterial({
            color: b.colorHex,
            transparent: true,
            opacity: i === 0 ? 0.38 : 0.18,
            roughness: 0.22,
            metalness: 0.18,
            clearcoat: 0.7,
            clearcoatRoughness: 0.2,
          });
          const slabMesh = new THREE.Mesh(slabGeo, bodyMat);
          slabMesh.userData = { index: i };
          g.add(slabMesh);
          hitTargets.push(slabMesh);

          const rimMat = new THREE.LineBasicMaterial({
            color: i === 0 ? 0xf59f72 : b.colorHex,
            transparent: true,
            opacity: i === 0 ? 1.0 : 0.55,
          });
          g.add(new THREE.LineSegments(rimGeo, rimMat));

          // Miniature data grid etched across slab top
          const gLinesPts: import('three').Vector3[] = [];
          for (let r = -2; r <= 2; r++) {
            gLinesPts.push(new THREE.Vector3(-0.62, 0.082, r * 0.42), new THREE.Vector3(0.62, 0.082, r * 0.42));
          }
          const innerGridGeo = new THREE.BufferGeometry().setFromPoints(gLinesPts);
          const innerGridMat = new THREE.LineBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.14 });
          g.add(new THREE.LineSegments(innerGridGeo, innerGridMat));
          disposables.push(innerGridGeo, innerGridMat);

          // 3D Theta-decay ribbon curve mounted atop slab
          const curvePts: import('three').Vector3[] = [];
          const steepness = 1.6 + (1 - i / 5) * 2.2;
          for (let s = 0; s <= 12; s++) {
            const u = s / 12;
            const z = -0.95 + u * 1.9;
            const hDecay = Math.pow(1 - u, 1.0 / (steepness * 0.55)) * (0.28 + (b.thetaLevel / 100) * 0.52);
            curvePts.push(new THREE.Vector3(0.32, 0.1 + hDecay, z));
          }
          const decayGeo = new THREE.TubeGeometry(new THREE.CatmullRomCurve3(curvePts), 20, 0.032, 8, false);
          const curveMat = new THREE.MeshBasicMaterial({ color: i === 0 ? 0xf8a675 : b.colorHex, transparent: true, opacity: i === 0 ? 1 : 0.72 });
          g.add(new THREE.Mesh(decayGeo, curveMat));
          disposables.push(decayGeo, curveMat);

          // Miniature strike/risk pillar bars along left side of slab
          const barMat = new THREE.MeshStandardMaterial({
            color: b.colorHex,
            emissive: b.colorHex,
            emissiveIntensity: i === 0 ? 0.55 : 0.18,
            roughness: 0.35,
            metalness: 0.25,
            transparent: true,
            opacity: 0.85,
          });
          const barHeights = [0.24, 0.42, 0.65, 0.48, 0.28].map((v) => v * (0.45 + (b.gammaLevel / 100) * 0.75));
          barHeights.forEach((bh, bi) => {
            const bm = new THREE.Mesh(barGeo, barMat);
            bm.scale.set(1, bh, 1);
            bm.position.set(-0.34, 0.08 + bh / 2, -0.78 + bi * 0.39);
            g.add(bm);
          });

          // Vertical Anchor Drop-Line to timeline rail
          const dropGeo = new THREE.BufferGeometry().setFromPoints([
            new THREE.Vector3(0, -0.06, 0),
            new THREE.Vector3(0, -1.35 - by, 0),
          ]);
          const pillarMat = new THREE.LineBasicMaterial({ color: b.colorHex, transparent: true, opacity: 0.35 });
          g.add(new THREE.Line(dropGeo, pillarMat));
          disposables.push(dropGeo, pillarMat, bodyMat, rimMat, barMat);

          root.add(g);
          slabs.push({
            group: g,
            bodyMat,
            rimMat,
            curveMat,
            barMat,
            pillarMat: pillarMat as unknown as import('three').MeshBasicMaterial,
            basePos: new THREE.Vector3(bx, by, bz),
            labelAnchor: new THREE.Vector3(bx, by + 0.92, bz - 0.1),
          });
        });

        // Curved Glowing Energy Arcs Showing Continuous Roll Between Slabs
        const arcCurves: import('three').CatmullRomCurve3[] = [];
        for (let i = 0; i < slabs.length - 1; i++) {
          const a = slabs[i].basePos;
          const b = slabs[i + 1].basePos;
          const mid = a.clone().lerp(b, 0.5);
          mid.y += 1.02;
          const curve = new THREE.CatmullRomCurve3([
            a.clone().add(new THREE.Vector3(0.45, 0.28, -0.1)),
            mid,
            b.clone().add(new THREE.Vector3(-0.45, 0.28, -0.1)),
          ]);
          arcCurves.push(curve);
          const tubeGeo = new THREE.TubeGeometry(curve, 22, 0.015, 6, false);
          const tubeMat = new THREE.MeshBasicMaterial({ color: 0xe85d22, transparent: true, opacity: 0.28 });
          root.add(new THREE.Mesh(tubeGeo, tubeMat));
          disposables.push(tubeGeo, tubeMat);
        }

        // Animated light pulses hopping forward along roll arcs
        const pulseGeo = new THREE.SphereGeometry(0.065, 12, 12);
        const pulseMat = new THREE.MeshBasicMaterial({ color: 0xfcb584 });
        const pulses = arcCurves.map((curve, idx) => {
          const m = new THREE.Mesh(pulseGeo, pulseMat);
          root.add(m);
          return { mesh: m, curve, offset: idx * 0.22 };
        });
        disposables.push(pulseGeo, pulseMat);

        // Theme Sync
        const syncTheme = () => {
          const isLight = document.documentElement.classList.contains('light');
          gridMats.forEach((m) => {
            m.opacity = isLight ? 0.22 : 0.44;
          });
          hemi.intensity = isLight ? 1.45 : 1.05;
        };
        syncTheme();
        window.addEventListener('pk-theme-change', syncTheme);

        // Raycaster Hover + Click
        const raycaster = new THREE.Raycaster();
        const pointer = new THREE.Vector2(-10, -10);
        let pointerParallaxX = 0;
        let pointerParallaxY = 0;

        const updatePointer = (e: PointerEvent) => {
          const rect = el.getBoundingClientRect();
          pointer.x = ((e.clientX - rect.left) / Math.max(1, rect.width)) * 2 - 1;
          pointer.y = -((e.clientY - rect.top) / Math.max(1, rect.height)) * 2 + 1;
          pointerParallaxX = pointer.x * 0.5;
          pointerParallaxY = pointer.y * 0.25;
        };

        const onPointerMove = (e: PointerEvent) => {
          updatePointer(e);
          raycaster.setFromCamera(pointer, camera);
          const hits = raycaster.intersectObjects(hitTargets, false);
          hoveredRef.current = hits.length ? hits[0].object.userData.index : -1;
          el.style.cursor = hoveredRef.current >= 0 ? 'pointer' : 'grab';
        };

        const onClick = (e: PointerEvent) => {
          updatePointer(e);
          raycaster.setFromCamera(pointer, camera);
          const hits = raycaster.intersectObjects(hitTargets, false);
          if (hits.length) {
            const idx = hits[0].object.userData.index;
            setActive(idx);
            setAutoPlay(false);
            playPulse();
          }
        };

        el.addEventListener('pointermove', onPointerMove);
        el.addEventListener('click', onClick);

        const onResize = () => {
          if (!el) return;
          width = el.clientWidth || 640;
          height = el.clientHeight || 420;
          camera.aspect = width / height;
          camera.updateProjectionMatrix();
          renderer.setSize(width, height);
        };
        window.addEventListener('resize', onResize);

        // Projection helper for HTML pill tags
        const tmpVec = new THREE.Vector3();
        let elapsed = 0;
        let last = performance.now();
        let lookTargetX = 0;

        const animate = () => {
          const now = performance.now();
          const dt = Math.min(0.05, (now - last) / 1000);
          last = now;
          elapsed += dt;

          const sel = activeRef.current;
          const hov = hoveredRef.current;

          slabs.forEach((s, i) => {
            const isSel = i === sel;
            const isHov = i === hov;
            const lift = isSel ? 0.52 : isHov ? 0.24 : 0;
            const ty = s.basePos.y + lift + Math.sin(elapsed * 0.9 + i * 0.7) * 0.035;
            s.group.position.y += (ty - s.group.position.y) * 0.09;

            const ts = isSel ? 1.07 : isHov ? 1.03 : 0.98;
            s.group.scale.x += (ts - s.group.scale.x) * 0.09;
            s.group.scale.z += (ts - s.group.scale.z) * 0.09;

            const isLight = document.documentElement.classList.contains('light');
            const targetOp = isSel ? (isLight ? 0.62 : 0.46) : isHov ? 0.30 : (isLight ? 0.24 : 0.16);
            s.bodyMat.opacity += (targetOp - s.bodyMat.opacity) * 0.08;
            s.rimMat.opacity += ((isSel ? 1.0 : isHov ? 0.85 : 0.42) - s.rimMat.opacity) * 0.08;
            s.barMat.emissiveIntensity += ((isSel ? 0.75 : isHov ? 0.38 : 0.12) - s.barMat.emissiveIntensity) * 0.08;

            // Project floating HTML badge coordinates tightly onto DOM node above tallest bar
            const lbl = labelRefs.current[i];
            if (lbl) {
              tmpVec.set(s.basePos.x, s.group.position.y + 1.38, s.basePos.z);
              tmpVec.applyMatrix4(root.matrixWorld);
              tmpVec.project(camera);
              const px = (tmpVec.x * 0.5 + 0.5) * width;
              const py = (-tmpVec.y * 0.5 + 0.5) * height;
              lbl.style.transform = `translate(-50%, -50%) translate(${px.toFixed(1)}px, ${py.toFixed(1)}px)`;
              lbl.style.opacity = tmpVec.z < 1 ? '1' : '0';
            }
          });

          // Move glow light to active slab
          const activeSlab = slabs[sel];
          if (activeSlab) {
            activeGlowLight.position.x += (activeSlab.basePos.x - activeGlowLight.position.x) * 0.08;
            activeGlowLight.position.y += (activeSlab.group.position.y + 1.2 - activeGlowLight.position.y) * 0.08;
            activeGlowLight.position.z += (activeSlab.basePos.z - activeGlowLight.position.z) * 0.08;
            activeGlowLight.color.setHex(BUCKETS[sel].colorHex);
          }

          // Animate light pulses across roll arcs
          pulses.forEach((p) => {
            const u = (elapsed * 0.34 + p.offset) % 1;
            p.curve.getPointAt(u, p.mesh.position);
          });

          // Gentle camera drift toward selected slab
          const desiredX = slabs[sel] ? slabs[sel].basePos.x * 0.24 : 0;
          lookTargetX += (desiredX - lookTargetX) * 0.04;
          root.rotation.y += (pointerParallaxX * 0.22 + Math.sin(elapsed * 0.18) * 0.06 - root.rotation.y) * 0.04;
          camera.position.y += (4.85 + pointerParallaxY * 0.65 - camera.position.y) * 0.04;
          camera.lookAt(lookTargetX, 0.15, 0);

          renderer.render(scene, camera);
        };
        renderer.setAnimationLoop(animate);

        teardown = () => {
          renderer.setAnimationLoop(null);
          el.removeEventListener('pointermove', onPointerMove);
          el.removeEventListener('click', onClick);
          window.removeEventListener('resize', onResize);
          window.removeEventListener('pk-theme-change', syncTheme);
          disposables.forEach((d) => d.dispose());
          gridHelper.geometry.dispose();
          gridMats.forEach((m) => m.dispose());
          renderer.dispose();
        };
      } catch {
        setFallback(true);
      }
    })();

    return () => {
      disposed = true;
      teardown?.();
    };
  }, []);

  const current = BUCKETS[active];

  return (
    <div className="pk-card overflow-hidden grid grid-cols-1 lg:grid-cols-12">
      {/* 3D Architectural Stage */}
      <div
        className="lg:col-span-7 relative min-h-[340px] sm:min-h-[420px] overflow-hidden"
        style={{
          background: 'radial-gradient(ellipse 75% 65% at 50% 42%, rgba(232,93,34,0.10), rgba(46,125,91,0.06) 55%, transparent 78%)',
        }}
      >
        <div ref={hostRef} className="h-[340px] sm:h-[420px] w-full relative z-0">
          {fallback && (
            <div className="h-full w-full flex items-center justify-center p-6 text-center font-mono text-[12px]" style={{ color: 'var(--fg-3)' }}>
              W0 → W1 → W2 → W3 → M1 → M2 Rolling Horizon Stack (Reduced Motion Mode)
            </div>
          )}
        </div>

        {/* Synchronized Floating 3D Slab Labels */}
        {!fallback && (
          <div className="pointer-events-none absolute inset-0 z-10 overflow-hidden">
            {BUCKETS.map((b, i) => (
              <button
                key={b.code}
                ref={(el) => { labelRefs.current[i] = el; }}
                type="button"
                onClick={() => { setActive(i); setAutoPlay(false); }}
                className="pointer-events-auto absolute top-0 left-0 rounded-full px-2 py-0.5 font-mono text-[10px] font-bold border-0 cursor-pointer transition-colors"
                style={{
                  background: active === i ? 'var(--accent)' : 'var(--glass-bar-bg)',
                  color: active === i ? 'var(--on-accent)' : 'var(--fg)',
                  backdropFilter: 'blur(8px)',
                  boxShadow: active === i
                    ? '0 4px 12px -2px rgba(232,93,34,0.85)'
                    : 'inset 0 0 0 1px var(--hair-strong)',
                  willChange: 'transform',
                }}
              >
                {b.code}
              </button>
            ))}
          </div>
        )}

        {/* Top Header Badge + Auto-Cycle Toggle */}
        <div className="absolute top-4 left-4 right-4 z-20 flex items-center justify-between gap-2 pointer-events-none">
          <div
            className="inline-flex items-center gap-1.5 font-mono text-[10.5px] uppercase tracking-[0.09em] px-3 py-1 rounded-full"
            style={{ background: 'var(--glass-bar-bg)', backdropFilter: 'blur(10px)', color: 'var(--fg-2)', boxShadow: 'inset 0 0 0 var(--hair-w) var(--hair)' }}
          >
            <Layers size={11} style={{ color: 'var(--accent-ink)' }} />
            3D Rolling Horizon Stack
          </div>
          <button
            type="button"
            onClick={() => setAutoPlay((v) => !v)}
            className="pointer-events-auto inline-flex items-center gap-1 font-mono text-[10px] uppercase tracking-[0.06em] px-2.5 py-1 rounded-full border-0 cursor-pointer"
            style={{ background: 'var(--glass-bar-bg)', backdropFilter: 'blur(10px)', color: 'var(--fg-2)', boxShadow: 'inset 0 0 0 var(--hair-w) var(--hair)' }}
          >
            {autoPlay ? <Pause size={10} /> : <Play size={10} />}
            {autoPlay ? 'Auto' : 'Paused'}
          </button>
        </div>

        <div className="pointer-events-none absolute bottom-3 left-4 z-20 font-mono text-[10px]" style={{ color: 'var(--fg-3)' }}>
          Click any 3D slab or pill · Theta curve + gamma bar silhouette
        </div>
      </div>

      {/* Upgraded Step Inspector Panel */}
      <div
        className="lg:col-span-5 p-6 sm:p-7 flex flex-col justify-between gap-5 border-t lg:border-t-0 lg:border-l"
        style={{ borderColor: 'var(--hair-soft)', background: 'var(--card)' }}
      >
        <div className="space-y-4">
          <div className="flex items-center justify-between gap-2">
            <span className="pk-eyebrow">No Single-Expiry Cliff</span>
            <span className="font-mono text-[11px] tabular" style={{ color: 'var(--fg-3)' }}>
              {String(active + 1).padStart(2, '0')} / 06
            </span>
          </div>

          {/* Stepper Pills + Prev/Next */}
          <div className="flex items-center justify-between gap-2">
            <div className="flex flex-wrap gap-1.5">
              {BUCKETS.map((b, i) => (
                <button
                  key={b.code}
                  type="button"
                  onClick={() => { setActive(i); setAutoPlay(false); }}
                  className="font-mono text-[11.5px] font-semibold px-2.5 py-1.5 rounded-full border-0 cursor-pointer transition-all"
                  style={
                    active === i
                      ? { background: 'var(--accent)', color: 'var(--on-accent)', boxShadow: '0 4px 12px -4px rgba(232,93,34,0.8)' }
                      : { background: 'var(--neutral-wash)', color: 'var(--fg-2)', boxShadow: 'inset 0 0 0 var(--hair-w) var(--hair)' }
                  }
                >
                  {b.code}
                </button>
              ))}
            </div>
            <div className="flex gap-1 shrink-0">
              <button
                type="button"
                aria-label="Previous horizon"
                onClick={() => { setActive((p) => (p - 1 + BUCKETS.length) % BUCKETS.length); setAutoPlay(false); }}
                className="h-7 w-7 rounded-full border-0 cursor-pointer flex items-center justify-center"
                style={{ background: 'var(--neutral-wash)', color: 'var(--fg)', boxShadow: 'inset 0 0 0 var(--hair-w) var(--hair)' }}
              >
                <ChevronLeft size={14} />
              </button>
              <button
                type="button"
                aria-label="Next horizon"
                onClick={() => { setActive((p) => (p + 1) % BUCKETS.length); setAutoPlay(false); }}
                className="h-7 w-7 rounded-full border-0 cursor-pointer flex items-center justify-center"
                style={{ background: 'var(--neutral-wash)', color: 'var(--fg)', boxShadow: 'inset 0 0 0 var(--hair-w) var(--hair)' }}
              >
                <ChevronRight size={14} />
              </button>
            </div>
          </div>

          {/* Detail Card */}
          <div className="pk-inset p-5 space-y-3.5">
            <div className="flex items-center justify-between gap-2">
              <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.06em]" style={{ color: current.accentHex }}>
                {current.code} · {current.dte}
              </span>
              <span className="pk-badge pk-badge--muted !h-[20px] !text-[9.5px]">{current.role}</span>
            </div>
            <h3 className="font-display text-[20px] font-bold m-0">{current.title}</h3>
            <p className="text-[13.5px] leading-[1.6] m-0" style={{ color: 'var(--fg-2)' }}>{current.desc}</p>

            {/* Relative Theta / Gamma Bars */}
            <div className="grid grid-cols-2 gap-3 pt-2">
              <div className="space-y-1.5">
                <div className="flex justify-between font-mono text-[10px]" style={{ color: 'var(--fg-3)' }}>
                  <span>THETA DECAY</span>
                  <span>{current.thetaLevel}%</span>
                </div>
                <div className="h-1.5 rounded-full overflow-hidden" style={{ background: 'var(--neutral-wash)' }}>
                  <div className="h-full rounded-full transition-all duration-300" style={{ width: `${current.thetaLevel}%`, background: 'var(--up-fill)' }} />
                </div>
              </div>
              <div className="space-y-1.5">
                <div className="flex justify-between font-mono text-[10px]" style={{ color: 'var(--fg-3)' }}>
                  <span>GAMMA SENS.</span>
                  <span>{current.gammaLevel}%</span>
                </div>
                <div className="h-1.5 rounded-full overflow-hidden" style={{ background: 'var(--neutral-wash)' }}>
                  <div className="h-full rounded-full transition-all duration-300" style={{ width: `${current.gammaLevel}%`, background: 'var(--accent)' }} />
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-2 pt-2 border-t text-[12px]" style={{ borderColor: 'var(--hair-soft)' }}>
              <div><strong style={{ color: 'var(--fg)' }}>Hedge overlap:</strong> <span style={{ color: 'var(--fg-2)' }}>{current.hedgeOverlap}</span></div>
              <div><strong style={{ color: 'var(--fg)' }}>Roll handoff:</strong> <span style={{ color: 'var(--fg-2)' }}>{current.rollConcept}</span></div>
            </div>
          </div>
        </div>

        <p className="text-[11.5px] leading-[1.5] m-0" style={{ color: 'var(--fg-3)' }}>
          Conceptual architecture view only — exact strikes, lot sizing, and trigger parameters remain proprietary.
        </p>
      </div>
    </div>
  );
}
