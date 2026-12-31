import { useEffect, useRef, useState } from 'react';

/**
 * Interactive 3D Implied-Volatility Surface (Three.js WebGL)
 * - Parametric volatility smile × term structure curvature
 * - Signal Orange (#E85D22) crest wireframe, Emerald (#2E7D5B) valleys, Crimson (#C84B4B) wing skew
 * - Smooth cursor tilt + gentle wave undulation
 * - Lazy-safe with automatic static fallback on reduced-motion or WebGL unavailability
 */
export default function VolSurfaceHero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [fallback, setFallback] = useState(false);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      setFallback(true);
      return;
    }

    let disposed = false;
    let cleanup: (() => void) | undefined;

    (async () => {
      try {
        const THREE = await import('three');
        if (disposed || !el) return;

        const width = el.clientWidth || 560;
        const height = el.clientHeight || 420;

        const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' });
        renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
        renderer.setSize(width, height);
        renderer.toneMapping = THREE.ACESFilmicToneMapping;
        renderer.toneMappingExposure = 1.05;
        el.innerHTML = '';
        el.appendChild(renderer.domElement);

        const scene = new THREE.Scene();

        const camera = new THREE.PerspectiveCamera(40, width / height, 0.1, 100);
        camera.position.set(5.4, 4.1, 6.2);
        camera.lookAt(0, 0.15, 0);

        // Parametric implied-volatility surface geometry
        const segX = 44;
        const segZ = 34;
        const sizeX = 7.4;
        const sizeZ = 5.4;

        const geo = new THREE.PlaneGeometry(sizeX, sizeZ, segX, segZ);
        geo.rotateX(-Math.PI / 2);

        const pos = geo.attributes.position as import('three').BufferAttribute;
        const colors = new Float32Array(pos.count * 3);
        const cLow = new THREE.Color('#2E7D5B');   // Bullish Emerald valley
        const cMid = new THREE.Color('#E85D22');   // Signal Orange crest
        const cHigh = new THREE.Color('#C84B4B');  // Bearish Crimson wing skew
        const tmpColor = new THREE.Color();

        const computeHeight = (x: number, z: number, t: number) => {
          const xn = x / (sizeX * 0.5); // moneyness -1..1
          const zn = (z + sizeZ * 0.5) / sizeZ; // maturity 0..1
          // Classic vol smile + skew + subtle term decay + calm wave motion
          const smile = Math.pow(xn, 2) * (1.45 - 0.55 * zn);
          const skew = -xn * 0.52 * (1.0 - 0.4 * zn);
          const term = 0.65 * Math.exp(-zn * 1.4);
          const wave = 0.11 * Math.sin(xn * 3.1 + t * 0.9) * Math.cos(zn * 2.4 - t * 0.55);
          return (smile + skew + term + wave) * 0.95 - 0.55;
        };

        for (let i = 0; i < pos.count; i++) {
          const x = pos.getX(i);
          const z = pos.getZ(i);
          const y = computeHeight(x, z, 0);
          pos.setY(i, y);

          const hNorm = Math.max(0, Math.min(1, (y + 0.6) / 2.2));
          if (hNorm < 0.52) tmpColor.copy(cLow).lerp(cMid, hNorm / 0.52);
          else tmpColor.copy(cMid).lerp(cHigh, (hNorm - 0.52) / 0.48);
          colors[i * 3] = tmpColor.r;
          colors[i * 3 + 1] = tmpColor.g;
          colors[i * 3 + 2] = tmpColor.b;
        }
        geo.setAttribute('color', new THREE.BufferAttribute(colors, 3));
        geo.computeVertexNormals();

        // Translucent surface fill
        const surfaceMat = new THREE.MeshBasicMaterial({
          vertexColors: true,
          transparent: true,
          opacity: 0.22,
          side: THREE.DoubleSide,
          depthWrite: false,
        });
        const surface = new THREE.Mesh(geo, surfaceMat);

        // Crisp glowing wireframe mesh
        const wireMat = new THREE.MeshBasicMaterial({
          vertexColors: true,
          wireframe: true,
          transparent: true,
          opacity: 0.82,
        });
        const wire = new THREE.Mesh(geo, wireMat);

        // Base coordinate floor grid (PK Logo Blueprint Grid)
        const floorGrid = new THREE.GridHelper(9.6, 12, 0x3b3f47, 0x262b31);
        floorGrid.position.y = -1.1;
        const gridMats = Array.isArray(floorGrid.material) ? floorGrid.material : [floorGrid.material];
        gridMats.forEach((m) => {
          m.transparent = true;
          m.opacity = 0.45;
        });

        // Subtle floating vertex beacons on ATM crest
        const ptsGeo = new THREE.BufferGeometry();
        const beaconCoords: number[] = [];
        for (let k = -4; k <= 4; k++) {
          const x = k * 0.72;
          const z = -1.1;
          beaconCoords.push(x, computeHeight(x, z, 0) + 0.06, z);
        }
        ptsGeo.setAttribute('position', new THREE.Float32BufferAttribute(beaconCoords, 3));
        const ptsMat = new THREE.PointsMaterial({ color: 0xf48b57, size: 0.14, transparent: true, opacity: 0.95 });
        const beacons = new THREE.Points(ptsGeo, ptsMat);

        const group = new THREE.Group();
        group.add(floorGrid, surface, wire, beacons);
        scene.add(group);

        // Interactive pointer parallax
        let targetRx = 0;
        let targetRy = -0.22;
        const onPointerMove = (e: PointerEvent) => {
          const rect = el.getBoundingClientRect();
          const nx = (e.clientX - rect.left) / Math.max(1, rect.width) - 0.5;
          const ny = (e.clientY - rect.top) / Math.max(1, rect.height) - 0.5;
          targetRy = -0.22 + nx * 0.48;
          targetRx = ny * 0.22;
        };
        el.addEventListener('pointermove', onPointerMove);

        // Theme sync for floor grid opacity
        const syncGrid = () => {
          const isLight = document.documentElement.classList.contains('light');
          gridMats.forEach((m) => {
            m.opacity = isLight ? 0.22 : 0.48;
          });
          surfaceMat.opacity = isLight ? 0.30 : 0.22;
          wireMat.opacity = isLight ? 0.78 : 0.85;
        };
        syncGrid();
        window.addEventListener('pk-theme-change', syncGrid);

        const onResize = () => {
          if (!el) return;
          const w = el.clientWidth || 560;
          const h = el.clientHeight || 420;
          camera.aspect = w / h;
          camera.updateProjectionMatrix();
          renderer.setSize(w, h);
        };
        window.addEventListener('resize', onResize);

        let elapsed = 0;
        let last = performance.now();
        const animate = () => {
          const now = performance.now();
          const dt = Math.min(0.05, (now - last) / 1000);
          last = now;
          elapsed += dt;

          // Update wave surface heights & colors smoothly
          const pAttr = geo.attributes.position as import('three').BufferAttribute;
          const cAttr = geo.attributes.color as import('three').BufferAttribute;
          for (let i = 0; i < pAttr.count; i++) {
            const x = pAttr.getX(i);
            const z = pAttr.getZ(i);
            const y = computeHeight(x, z, elapsed);
            pAttr.setY(i, y);

            const hNorm = Math.max(0, Math.min(1, (y + 0.6) / 2.2));
            if (hNorm < 0.52) tmpColor.copy(cLow).lerp(cMid, hNorm / 0.52);
            else tmpColor.copy(cMid).lerp(cHigh, (hNorm - 0.52) / 0.48);
            cAttr.setXYZ(i, tmpColor.r, tmpColor.g, tmpColor.b);
          }
          pAttr.needsUpdate = true;
          cAttr.needsUpdate = true;

          const bAttr = ptsGeo.attributes.position as import('three').BufferAttribute;
          for (let k = 0; k <= 8; k++) {
            const x = (k - 4) * 0.72;
            const z = -1.1;
            bAttr.setY(k, computeHeight(x, z, elapsed) + 0.08);
          }
          bAttr.needsUpdate = true;

          group.rotation.y += (targetRy + Math.sin(elapsed * 0.25) * 0.14 - group.rotation.y) * 0.045;
          group.rotation.x += (targetRx - group.rotation.x) * 0.045;

          renderer.render(scene, camera);
        };
        renderer.setAnimationLoop(animate);

        cleanup = () => {
          renderer.setAnimationLoop(null);
          el.removeEventListener('pointermove', onPointerMove);
          window.removeEventListener('resize', onResize);
          window.removeEventListener('pk-theme-change', syncGrid);
          geo.dispose();
          ptsGeo.dispose();
          surfaceMat.dispose();
          wireMat.dispose();
          ptsMat.dispose();
          floorGrid.geometry.dispose();
          gridMats.forEach((m) => m.dispose());
          renderer.dispose();
        };
      } catch {
        setFallback(true);
      }
    })();

    return () => {
      disposed = true;
      cleanup?.();
    };
  }, []);

  return (
    <div className="relative h-[320px] sm:h-[400px] lg:h-[440px] w-full rounded-[24px] overflow-hidden"
      style={{
        background: 'radial-gradient(ellipse 70% 60% at 50% 42%, rgba(232,93,34,0.12), rgba(20,20,20,0.0) 72%)',
        boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.08), inset 0 0 0 var(--hair-w) var(--hair)',
      }}
    >
      {/* Interactive Canvas */}
      <div ref={containerRef} className="h-full w-full cursor-grab active:cursor-grabbing">
        {fallback && (
          <img
            src="/brand/hero-vol-fallback.jpg"
            alt="3D Implied Volatility Surface visualization"
            className="h-full w-full object-cover"
          />
        )}
      </div>

      {/* Minimal Floating Axis Caption */}
      <div className="pointer-events-none absolute top-4 left-4 flex items-center gap-2 rounded-full px-3 py-1 text-[10.5px] font-mono uppercase tracking-[0.08em]"
        style={{ background: 'var(--glass-bar-bg)', backdropFilter: 'blur(10px)', color: 'var(--fg-2)', boxShadow: 'inset 0 0 0 var(--hair-w) var(--hair)' }}>
        <span className="h-1.5 w-1.5 rounded-full" style={{ background: 'var(--accent)' }} />
        Live IV Surface · Interactive 3D
      </div>

      <div className="pointer-events-none absolute bottom-3.5 inset-x-4 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.06em]" style={{ color: 'var(--fg-3)' }}>
        <span>Moneyness (PE Skew ← ATM → CE)</span>
        <span className="hidden sm:inline">Move cursor to orbit</span>
      </div>
    </div>
  );
}
