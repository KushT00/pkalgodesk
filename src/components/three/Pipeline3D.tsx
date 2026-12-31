import { useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Pause, Play, ShieldCheck } from 'lucide-react';
import { playPulse } from '@/lib/sound';

interface PipelineStage {
  num: string;
  name: string;
  short: string;
  latency: string;
  security: string;
  summary: string;
  checks: string[];
  fallback: string;
  colorHex: number;
}

const STAGES: PipelineStage[] = [
  {
    num: '01',
    name: 'Quant Engine',
    short: 'Signal Core',
    latency: '< 12ms tick eval',
    security: 'Deterministic state',
    summary: 'Ingests normalized index/options snapshots, computes volatility & regime features, and emits structured order intents rather than raw broker payloads.',
    checks: ['Schema & stale-quote check', 'Idempotent intent ID tagging', 'Regime / event blackout guard'],
    fallback: 'Holds flat & flags telemetry warning if data feed misses heartbeat.',
    colorHex: 0x3b8f6b,
  },
  {
    num: '02',
    name: 'Risk Gate',
    short: 'Pre-Trade Lock',
    latency: '< 4ms local gate',
    security: 'Hard kill-switch',
    summary: 'Mandatory deterministic firewall sitting ahead of every broker adapter. Blocks oversized lots, breached daily MTM limits, or rapid duplicate orders.',
    checks: ['Max daily loss & drawdown lock', 'Lot cap & freeze-qty auto-split', 'Cooldown & duplicate-leg filter'],
    fallback: 'Rejects intent locally with reason code; never retries blindly.',
    colorHex: 0x4795f5,
  },
  {
    num: '03',
    name: 'Static IP Tunnel',
    short: 'Encrypted Vault',
    latency: '18–45ms TLS hop',
    security: 'AES-GCM + Static IP',
    summary: 'Routes whitelisted broker sessions through a dedicated static-IP tunnel while credentials remain encrypted locally on your host device.',
    checks: ['Whitelisted static-IP egress', 'AES-GCM 256-bit key isolation', 'Short-lived session token refresh'],
    fallback: 'Circuit-breaker trips on TLS / IP mismatch; alerts dispatched immediately.',
    colorHex: 0xe85d22,
  },
  {
    num: '04',
    name: 'Broker API Hub',
    short: 'Adapter Layer',
    latency: '65–140ms fill ack',
    security: '41+ adapter specs',
    summary: 'Normalizes order placement, modification, margin checks & position reconciliation across Zerodha, Dhan, Kotak Neo, Angel One, Fyers, Upstox & OpenAlgo.',
    checks: ['Rate-limit token bucket pacing', 'Fill & partial-fill reconciliation', 'Broker rejection translation'],
    fallback: 'Triggers graceful cancel/reconcile loop + F6/F7 manual panic exit.',
    colorHex: 0x40b7c9,
  },
  {
    num: '05',
    name: 'Telemetry DB',
    short: 'Audit & Alerts',
    latency: 'Async EOD + live',
    security: 'Append-only ledger',
    summary: 'Captures order latency histograms, slippage drift, realized/unrealized MTM, and Telegram/Webhook alerts into a tamper-clear audit log.',
    checks: ['Per-order confirm latency histogram', 'Slippage vs mid-quote variance', 'Automated EOD snapshot export'],
    fallback: 'Local SQLite write buffer prevents dropped logs during network flaps.',
    colorHex: 0x7b6be0,
  },
];

export default function Pipeline3D() {
  const hostRef = useRef<HTMLDivElement>(null);
  const labelRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const activeRef = useRef(2);
  const hoveredRef = useRef(-1);

  const [active, setActive] = useState(2);
  const [autoPlay, setAutoPlay] = useState(true);
  const [fallback, setFallback] = useState(false);

  useEffect(() => {
    activeRef.current = active;
  }, [active]);

  useEffect(() => {
    if (!autoPlay) return;
    const id = window.setInterval(() => {
      setActive((prev) => (prev + 1) % STAGES.length);
    }, 3900);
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

        let width = el.clientWidth || 960;
        let height = el.clientHeight || 360;

        const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' });
        renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
        renderer.setSize(width, height);
        renderer.toneMapping = THREE.ACESFilmicToneMapping;
        renderer.toneMappingExposure = 1.15;
        el.innerHTML = '';
        el.appendChild(renderer.domElement);

        const scene = new THREE.Scene();

        const camera = new THREE.PerspectiveCamera(32, width / height, 0.1, 100);
        camera.position.set(0, 4.4, 9.8);
        camera.lookAt(0, 0.1, 0);

        // Lighting
        const hemi = new THREE.HemisphereLight(0xf6f5f0, 0x181a1f, 1.15);
        scene.add(hemi);
        const keyLight = new THREE.DirectionalLight(0xfff1e4, 1.85);
        keyLight.position.set(5, 9, 8);
        scene.add(keyLight);
        const fillLight = new THREE.DirectionalLight(0x6ac298, 1.0);
        fillLight.position.set(-8, 4, -4);
        scene.add(fillLight);
        const activeLight = new THREE.PointLight(0xe85d22, 3.8, 7);
        scene.add(activeLight);

        const root = new THREE.Group();
        scene.add(root);

        // Circuit Floor Grid
        const grid = new THREE.GridHelper(16, 20, 0x3b414b, 0x22262d);
        grid.position.y = -0.95;
        const gridMats = Array.isArray(grid.material) ? grid.material : [grid.material];
        gridMats.forEach((m) => {
          m.transparent = true;
          m.opacity = 0.42;
        });
        root.add(grid);

        const spacing = 2.42;
        const xs = STAGES.map((_, i) => (i - (STAGES.length - 1) / 2) * spacing);
        const disposables: { dispose: () => void }[] = [];
        const hitTargets: import('three').Object3D[] = [];

        interface NodeVisual {
          group: import('three').Group;
          sculpture: import('three').Group;
          ringMat: import('three').MeshBasicMaterial;
          plinthMat: import('three').MeshStandardMaterial;
          bars?: import('three').Mesh[];
          rings?: import('three').Mesh[];
          x: number;
        }

        const plinthGeo = new THREE.CylinderGeometry(0.72, 0.84, 0.24, 8);
        const ringGeo = new THREE.RingGeometry(0.86, 0.94, 32);
        ringGeo.rotateX(-Math.PI / 2);
        const hitGeo = new THREE.CylinderGeometry(0.95, 0.95, 1.9, 12);
        const hitMat = new THREE.MeshBasicMaterial({ visible: false });
        disposables.push(plinthGeo, ringGeo, hitGeo, hitMat);

        const nodes: NodeVisual[] = STAGES.map((st, i) => {
          const x = xs[i];
          const group = new THREE.Group();
          group.position.set(x, -0.82, 0);

          // Invisible generous raycast target
          const hit = new THREE.Mesh(hitGeo, hitMat);
          hit.position.y = 0.95;
          hit.userData = { index: i };
          group.add(hit);
          hitTargets.push(hit);

          // Octagonal Plinth Base
          const plinthMat = new THREE.MeshStandardMaterial({
            color: 0x26282e,
            emissive: st.colorHex,
            emissiveIntensity: i === 2 ? 0.35 : 0.08,
            metalness: 0.55,
            roughness: 0.32,
          });
          const plinth = new THREE.Mesh(plinthGeo, plinthMat);
          plinth.position.y = 0.12;
          group.add(plinth);
          disposables.push(plinthMat);

          // Floor Perimeter Pulse Ring
          const ringMat = new THREE.MeshBasicMaterial({
            color: st.colorHex,
            transparent: true,
            opacity: i === 2 ? 0.95 : 0.35,
            side: THREE.DoubleSide,
          });
          const ring = new THREE.Mesh(ringGeo, ringMat);
          ring.position.y = 0.01;
          group.add(ring);
          disposables.push(ringMat);

          // Unique Architectural 3D Mini-Sculpture per Stage
          const sculpture = new THREE.Group();
          sculpture.position.y = 1.05;
          group.add(sculpture);

          const metalMat = new THREE.MeshStandardMaterial({
            color: st.colorHex,
            emissive: st.colorHex,
            emissiveIntensity: 0.25,
            metalness: 0.65,
            roughness: 0.24,
          });
          const glassMat = new THREE.MeshPhysicalMaterial({
            color: st.colorHex,
            transparent: true,
            opacity: 0.35,
            roughness: 0.12,
            metalness: 0.1,
            clearcoat: 1.0,
          });
          disposables.push(metalMat, glassMat);

          const extra: { bars?: import('three').Mesh[]; rings?: import('three').Mesh[] } = {};

          if (i === 0) {
            // 01 Quant Engine: dual counter-rotating gyro torus + spark core
            const t1Geo = new THREE.TorusGeometry(0.46, 0.048, 12, 32);
            const t2Geo = new THREE.TorusGeometry(0.32, 0.04, 12, 28);
            const coreGeo = new THREE.OctahedronGeometry(0.18, 0);
            const t1 = new THREE.Mesh(t1Geo, metalMat);
            const t2 = new THREE.Mesh(t2Geo, glassMat);
            t2.rotation.x = Math.PI / 2;
            const core = new THREE.Mesh(coreGeo, metalMat);
            sculpture.add(t1, t2, core);
            extra.rings = [t1, t2];
            disposables.push(t1Geo, t2Geo, coreGeo);
          } else if (i === 1) {
            // 02 Risk Gate: octagonal shield iris + lock bar
            const outerGeo = new THREE.TorusGeometry(0.48, 0.06, 6, 8);
            const paneGeo = new THREE.CylinderGeometry(0.38, 0.38, 0.08, 8);
            paneGeo.rotateX(Math.PI / 2);
            const barGeo = new THREE.BoxGeometry(0.76, 0.07, 0.12);
            const outer = new THREE.Mesh(outerGeo, metalMat);
            const pane = new THREE.Mesh(paneGeo, glassMat);
            const lockBar = new THREE.Mesh(barGeo, metalMat);
            sculpture.add(outer, pane, lockBar);
            extra.rings = [outer];
            disposables.push(outerGeo, paneGeo, barGeo);
          } else if (i === 2) {
            // 03 Static IP Tunnel: 3 concentric encrypted vault rings + core beam
            const rGeo = new THREE.TorusGeometry(0.48, 0.042, 12, 32);
            const beamGeo = new THREE.CylinderGeometry(0.09, 0.09, 0.85, 16);
            beamGeo.rotateZ(Math.PI / 2);
            const r1 = new THREE.Mesh(rGeo, metalMat);
            r1.position.x = -0.26;
            r1.rotation.y = Math.PI / 2;
            const r2 = new THREE.Mesh(rGeo, glassMat);
            r2.rotation.y = Math.PI / 2;
            const r3 = new THREE.Mesh(rGeo, metalMat);
            r3.position.x = 0.26;
            r3.rotation.y = Math.PI / 2;
            const beam = new THREE.Mesh(beamGeo, new THREE.MeshBasicMaterial({ color: 0xffa672, transparent: true, opacity: 0.72 }));
            sculpture.add(r1, r2, r3, beam);
            extra.rings = [r1, r2, r3];
            disposables.push(rGeo, beamGeo, beam.material);
          } else if (i === 3) {
            // 04 Broker API Hub: central cylinder + 4 fanning spoke beacons
            const hubGeo = new THREE.CylinderGeometry(0.24, 0.28, 0.34, 16);
            const spokeGeo = new THREE.CylinderGeometry(0.025, 0.025, 0.56, 8);
            const pinGeo = new THREE.SphereGeometry(0.095, 12, 12);
            const hub = new THREE.Mesh(hubGeo, metalMat);
            sculpture.add(hub);
            for (let k = 0; k < 4; k++) {
              const ang = (k / 4) * Math.PI * 2 + Math.PI / 4;
              const arm = new THREE.Group();
              arm.rotation.y = ang;
              const spoke = new THREE.Mesh(spokeGeo, glassMat);
              spoke.rotation.z = Math.PI / 2;
              spoke.position.x = 0.36;
              const pin = new THREE.Mesh(pinGeo, metalMat);
              pin.position.set(0.62, 0.08, 0);
              arm.add(spoke, pin);
              sculpture.add(arm);
            }
            disposables.push(hubGeo, spokeGeo, pinGeo);
          } else {
            // 05 Telemetry DB: 3 stacked ledger discs + animated rising bar ring
            const discGeo = new THREE.CylinderGeometry(0.42, 0.42, 0.09, 24);
            const barGeo = new THREE.BoxGeometry(0.08, 0.45, 0.08);
            for (let d = 0; d < 3; d++) {
              const disc = new THREE.Mesh(discGeo, d === 2 ? metalMat : glassMat);
              disc.position.y = -0.22 + d * 0.2;
              sculpture.add(disc);
            }
            const bars: import('three').Mesh[] = [];
            for (let k = 0; k < 5; k++) {
              const b = new THREE.Mesh(barGeo, metalMat);
              const ang = (k / 5) * Math.PI * 2;
              b.position.set(Math.cos(ang) * 0.56, 0.1, Math.sin(ang) * 0.56);
              sculpture.add(b);
              bars.push(b);
            }
            extra.bars = bars;
            disposables.push(discGeo, barGeo);
          }

          root.add(group);
          return { group, sculpture, ringMat, plinthMat, x, ...extra };
        });

        // Curved Fiber-Optic Conduits Between Stages
        const curves: import('three').CatmullRomCurve3[] = [];
        for (let i = 0; i < xs.length - 1; i++) {
          const x1 = xs[i] + 0.65;
          const x2 = xs[i + 1] - 0.65;
          const curve = new THREE.CatmullRomCurve3([
            new THREE.Vector3(x1, 0.22, 0),
            new THREE.Vector3((x1 + x2) / 2, 0.42 + (i % 2 === 0 ? 0.1 : -0.08), i % 2 === 0 ? 0.25 : -0.25),
            new THREE.Vector3(x2, 0.22, 0),
          ]);
          curves.push(curve);
          const tubeGeo = new THREE.TubeGeometry(curve, 24, 0.032, 8, false);
          const tubeMat = new THREE.MeshStandardMaterial({
            color: 0x3b414b,
            emissive: 0x2e7d5b,
            emissiveIntensity: 0.28,
            metalness: 0.5,
            roughness: 0.3,
          });
          root.add(new THREE.Mesh(tubeGeo, tubeMat));
          disposables.push(tubeGeo, tubeMat);
        }

        // Flowing Glowing Data Packets Along Full Multi-Stage Spline
        const fullPath = new THREE.CatmullRomCurve3(
          curves.flatMap((c, i) => (i === 0 ? c.getPoints(10) : c.getPoints(10).slice(1)))
        );
        const pktGeo = new THREE.SphereGeometry(0.085, 14, 14);
        const haloGeo = new THREE.SphereGeometry(0.16, 12, 12);
        const pktMat = new THREE.MeshBasicMaterial({ color: 0xffa873 });
        const haloMat = new THREE.MeshBasicMaterial({ color: 0xe85d22, transparent: true, opacity: 0.28 });
        const packets = [0, 0.2, 0.4, 0.6, 0.8].map((offset) => {
          const m = new THREE.Mesh(pktGeo, pktMat);
          const h = new THREE.Mesh(haloGeo, haloMat);
          m.add(h);
          root.add(m);
          return { mesh: m, offset };
        });
        disposables.push(pktGeo, haloGeo, pktMat, haloMat);

        // Theme Sync
        const syncTheme = () => {
          const isLight = document.documentElement.classList.contains('light');
          gridMats.forEach((m) => { m.opacity = isLight ? 0.20 : 0.44; });
          hemi.intensity = isLight ? 1.55 : 1.1;
          nodes.forEach((n) => {
            n.plinthMat.color.setHex(isLight ? 0xd8d5ce : 0x26282e);
          });
        };
        syncTheme();
        window.addEventListener('pk-theme-change', syncTheme);

        // Raycaster
        const raycaster = new THREE.Raycaster();
        const pointer = new THREE.Vector2(-10, -10);
        let parX = 0;
        let parY = 0;

        const readPointer = (e: PointerEvent) => {
          const rect = el.getBoundingClientRect();
          pointer.x = ((e.clientX - rect.left) / Math.max(1, rect.width)) * 2 - 1;
          pointer.y = -((e.clientY - rect.top) / Math.max(1, rect.height)) * 2 + 1;
          parX = pointer.x * 0.4;
          parY = pointer.y * 0.25;
        };

        const onPointerMove = (e: PointerEvent) => {
          readPointer(e);
          raycaster.setFromCamera(pointer, camera);
          const hits = raycaster.intersectObjects(hitTargets, false);
          hoveredRef.current = hits.length ? hits[0].object.userData.index : -1;
          el.style.cursor = hoveredRef.current >= 0 ? 'pointer' : 'grab';
        };

        const onClick = (e: PointerEvent) => {
          readPointer(e);
          raycaster.setFromCamera(pointer, camera);
          const hits = raycaster.intersectObjects(hitTargets, false);
          if (hits.length) {
            setActive(hits[0].object.userData.index);
            setAutoPlay(false);
            playPulse();
          }
        };

        el.addEventListener('pointermove', onPointerMove);
        el.addEventListener('click', onClick);

        const onResize = () => {
          if (!el) return;
          width = el.clientWidth || 960;
          height = el.clientHeight || 360;
          camera.aspect = width / height;
          camera.updateProjectionMatrix();
          renderer.setSize(width, height);
        };
        window.addEventListener('resize', onResize);

        const tmp = new THREE.Vector3();
        let elapsed = 0;
        let last = performance.now();
        let camX = 0;

        const animate = () => {
          const now = performance.now();
          elapsed += Math.min(0.05, (now - last) / 1000);
          last = now;

          const sel = activeRef.current;
          const hov = hoveredRef.current;

          nodes.forEach((n, i) => {
            const isSel = i === sel;
            const isHov = i === hov;

            const bob = Math.sin(elapsed * 1.15 + i * 0.9) * 0.06;
            n.sculpture.position.y = 1.05 + bob + (isSel ? 0.16 : isHov ? 0.08 : 0);
            n.sculpture.rotation.y += isSel ? 0.015 : 0.006;

            if (n.rings && i === 0) {
              n.rings[0].rotation.x = elapsed * 0.8;
              n.rings[1].rotation.z = -elapsed * 1.05;
            }
            if (n.rings && i === 2) {
              n.rings.forEach((r, ri) => {
                r.rotation.x = elapsed * (0.4 + ri * 0.2);
              });
            }
            if (n.bars) {
              n.bars.forEach((b, bi) => {
                const s = 0.45 + 0.55 * (0.5 + 0.5 * Math.sin(elapsed * 2.2 + bi * 1.1));
                b.scale.y = s;
              });
            }

            const sTarget = isSel ? 1.16 : isHov ? 1.06 : 0.96;
            n.sculpture.scale.setScalar(n.sculpture.scale.x + (sTarget - n.sculpture.scale.x) * 0.09);
            n.plinthMat.emissiveIntensity += ((isSel ? 0.55 : isHov ? 0.25 : 0.06) - n.plinthMat.emissiveIntensity) * 0.08;
            n.ringMat.opacity += ((isSel ? 1.0 : isHov ? 0.72 : 0.28) - n.ringMat.opacity) * 0.08;

            const lbl = labelRefs.current[i];
            if (lbl) {
              tmp.set(n.x, 1.32, 0);
              tmp.applyMatrix4(root.matrixWorld);
              tmp.project(camera);
              const px = (tmp.x * 0.5 + 0.5) * width;
              const py = (-tmp.y * 0.5 + 0.5) * height;
              lbl.style.transform = `translate(-50%, -50%) translate(${px.toFixed(1)}px, ${py.toFixed(1)}px)`;
              lbl.style.opacity = tmp.z < 1 ? '1' : '0';
            }
          });

          // Move accent light to selected stage
          const activeNode = nodes[sel];
          if (activeNode) {
            activeLight.position.x += (activeNode.x - activeLight.position.x) * 0.09;
            activeLight.position.y = 1.4;
            activeLight.position.z = 1.2;
            activeLight.color.setHex(STAGES[sel].colorHex);
          }

          // Stream light packets smoothly across curved spline
          packets.forEach((pk) => {
            const u = (elapsed * 0.16 + pk.offset) % 1;
            fullPath.getPointAt(u, pk.mesh.position);
          });

          // Subtle camera follow
          const desiredCamX = (activeNode ? activeNode.x * 0.24 : 0) + parX * 1.1;
          camX += (desiredCamX - camX) * 0.04;
          camera.position.x = camX;
          camera.position.y += (4.35 + parY * 0.85 - camera.position.y) * 0.04;
          camera.lookAt(activeNode ? activeNode.x * 0.16 : 0, 0.15, 0);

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
          grid.geometry.dispose();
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

  const current = STAGES[active];

  return (
    <div className="pk-card overflow-hidden">
      {/* 3D Interactive Stage */}
      <div
        className="relative h-[300px] sm:h-[360px] w-full overflow-hidden"
        style={{
          background: 'radial-gradient(ellipse 68% 60% at 50% 48%, rgba(232,93,34,0.10), rgba(46,125,91,0.06) 54%, transparent 78%)',
        }}
      >
        <div ref={hostRef} className="h-full w-full relative z-0">
          {fallback && (
            <div className="h-full w-full flex items-center justify-center font-mono text-[12px]" style={{ color: 'var(--fg-3)' }}>
              01 Quant Engine → 02 Risk Gate → 03 Static IP Tunnel → 04 Broker API → 05 Telemetry DB
            </div>
          )}
        </div>

        {/* Floating Stage Number Labels */}
        {!fallback && (
          <div className="pointer-events-none absolute inset-0 z-10 overflow-hidden">
            {STAGES.map((st, i) => (
              <button
                key={st.num}
                ref={(el) => { labelRefs.current[i] = el; }}
                type="button"
                onClick={() => { setActive(i); setAutoPlay(false); }}
                className="pointer-events-auto absolute top-0 left-0 rounded-full px-2 py-0.5 font-mono text-[10px] font-bold border-0 cursor-pointer"
                style={{
                  background: active === i ? 'var(--accent)' : 'var(--glass-bar-bg)',
                  color: active === i ? 'var(--on-accent)' : 'var(--fg)',
                  backdropFilter: 'blur(8px)',
                  boxShadow: active === i ? '0 4px 12px -2px rgba(232,93,34,0.85)' : 'inset 0 0 0 1px var(--hair-strong)',
                  willChange: 'transform',
                }}
              >
                {st.num}
              </button>
            ))}
          </div>
        )}

        {/* Top Chrome */}
        <div className="absolute top-4 left-4 right-4 z-20 flex items-center justify-between gap-2 pointer-events-none">
          <div
            className="inline-flex items-center gap-1.5 font-mono text-[10.5px] uppercase tracking-[0.09em] px-3 py-1 rounded-full"
            style={{ background: 'var(--glass-bar-bg)', backdropFilter: 'blur(10px)', color: 'var(--fg-2)', boxShadow: 'inset 0 0 0 var(--hair-w) var(--hair)' }}
          >
            <ShieldCheck size={12} style={{ color: 'var(--accent-ink)' }} />
            Click any 3D node to inspect
          </div>
          <div className="pointer-events-auto flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => setAutoPlay((v) => !v)}
              className="inline-flex items-center gap-1 font-mono text-[10px] uppercase tracking-[0.06em] px-2.5 py-1 rounded-full border-0 cursor-pointer"
              style={{ background: 'var(--glass-bar-bg)', backdropFilter: 'blur(10px)', color: 'var(--fg-2)', boxShadow: 'inset 0 0 0 var(--hair-w) var(--hair)' }}
            >
              {autoPlay ? <Pause size={10} /> : <Play size={10} />}
              {autoPlay ? 'Auto' : 'Paused'}
            </button>
            <button
              type="button"
              aria-label="Previous pipeline node"
              onClick={() => { setActive((p) => (p - 1 + STAGES.length) % STAGES.length); setAutoPlay(false); }}
              className="h-6 w-6 rounded-full border-0 cursor-pointer flex items-center justify-center"
              style={{ background: 'var(--glass-bar-bg)', color: 'var(--fg)', boxShadow: 'inset 0 0 0 var(--hair-w) var(--hair)' }}
            >
              <ChevronLeft size={13} />
            </button>
            <button
              type="button"
              aria-label="Next pipeline node"
              onClick={() => { setActive((p) => (p + 1) % STAGES.length); setAutoPlay(false); }}
              className="h-6 w-6 rounded-full border-0 cursor-pointer flex items-center justify-center"
              style={{ background: 'var(--glass-bar-bg)', color: 'var(--fg)', boxShadow: 'inset 0 0 0 var(--hair-w) var(--hair)' }}
            >
              <ChevronRight size={13} />
            </button>
          </div>
        </div>
      </div>

      {/* Interactive Numbered Stepper Rail */}
      <div className="grid grid-cols-2 sm:grid-cols-5 border-t border-b" style={{ borderColor: 'var(--hair-soft)' }}>
        {STAGES.map((st, i) => {
          const on = active === i;
          return (
            <button
              key={st.num}
              type="button"
              onClick={() => { setActive(i); setAutoPlay(false); }}
              className="px-4 py-3.5 text-left border-0 cursor-pointer transition-all relative"
              style={{
                background: on ? 'var(--accent-wash)' : 'transparent',
                boxShadow: on ? 'inset 0 -2px 0 var(--accent)' : 'none',
              }}
            >
              <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.08em]">
                <span style={{ color: on ? 'var(--accent-ink)' : 'var(--fg-3)' }}>{st.num}</span>
                <span className="hidden xl:inline" style={{ color: 'var(--fg-3)' }}>{st.short}</span>
              </div>
              <div className="text-[13px] font-semibold mt-0.5" style={{ color: on ? 'var(--fg)' : 'var(--fg-2)' }}>
                {st.name}
              </div>
            </button>
          );
        })}
      </div>

      {/* Deep Stage Inspector Drawer */}
      <div className="p-6 sm:p-7 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start" style={{ background: 'var(--surface)' }}>
        <div className="lg:col-span-7 space-y-2.5">
          <div className="flex flex-wrap items-center gap-2">
            <span className="pk-badge pk-badge--accent">Stage {current.num}</span>
            <span className="pk-badge pk-badge--info">{current.latency}</span>
            <span className="pk-badge pk-badge--up">{current.security}</span>
          </div>
          <h3 className="font-display text-[21px] font-bold m-0">{current.name}</h3>
          <p className="text-[14px] leading-[1.65] m-0" style={{ color: 'var(--fg-2)' }}>{current.summary}</p>
        </div>

        <div className="lg:col-span-5 pk-inset p-4 space-y-3" style={{ background: 'var(--card)' }}>
          <div className="font-mono text-[10px] uppercase tracking-[0.09em]" style={{ color: 'var(--fg-3)' }}>
            Mandatory Guardrails
          </div>
          <ul className="list-disc space-y-1.5 m-0 pl-4 text-[12.5px] marker:text-[var(--accent-ink)]" style={{ color: 'var(--fg-prose)' }}>
            {current.checks.map((c) => <li key={c}>{c}</li>)}
          </ul>
          <div className="pt-2.5 border-t text-[12px]" style={{ borderColor: 'var(--hair-soft)', color: 'var(--fg-2)' }}>
            <strong style={{ color: 'var(--accent-ink)' }}>Fallback:</strong> {current.fallback}
          </div>
        </div>
      </div>
    </div>
  );
}
