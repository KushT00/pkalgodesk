import { useEffect, useRef, useState } from 'react';

/**
 * Signature Live 3D Footer WebGL Scene:
 * - Sculptural glowing Gyroscopic Torus-Knot Volatility Core + 3 orbital rings
 * - Rising Emerald-to-Signal-Orange undulating perspective wave floor
 * - Orbiting metallic node spheres with faint radial constellation traces
 * - Scroll-reveal dolly: rises & accelerates subtly as the user scrolls to the footer
 */
export default function FooterWebGL() {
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
        let height = el.clientHeight || 480;

        const renderer = new THREE.WebGLRenderer({
          antialias: true,
          alpha: true,
          powerPreference: 'high-performance',
        });
        renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
        renderer.setSize(width, height);
        renderer.toneMapping = THREE.ACESFilmicToneMapping;
        renderer.toneMappingExposure = 1.18;
        el.innerHTML = '';
        el.appendChild(renderer.domElement);

        const scene = new THREE.Scene();
        const camera = new THREE.PerspectiveCamera(36, width / height, 0.2, 80);
        camera.position.set(0.0, 2.0, 10.4);
        camera.lookAt(0.6, -0.1, 0);

        const hemi = new THREE.HemisphereLight(0xffeedd, 0x111518, 1.3);
        const key = new THREE.DirectionalLight(0xffa970, 2.2);
        key.position.set(7, 8, 6);
        const rim = new THREE.DirectionalLight(0x57c793, 1.4);
        rim.position.set(-7, 3, -5);
        scene.add(hemi, key, rim);

        const root = new THREE.Group();
        scene.add(root);

        const disposables: { dispose: () => void }[] = [];

        // 1. Sculptural Gyroscopic Option Core (framed cleanly right-of-center to keep link columns crisp)
        const coreGroup = new THREE.Group();
        coreGroup.position.set(4.5, 0.25, -1.4);
        root.add(coreGroup);

        const knotGeo = new THREE.TorusKnotGeometry(1.18, 0.055, 110, 14, 2, 3);
        const knotWireGeo = new THREE.WireframeGeometry(knotGeo);
        const knotMat = new THREE.MeshStandardMaterial({
          color: 0xe85d22,
          emissive: 0xe85d22,
          emissiveIntensity: 0.42,
          metalness: 0.72,
          roughness: 0.26,
          transparent: true,
          opacity: 0.72,
        });
        const knotWireMat = new THREE.LineBasicMaterial({ color: 0xf9b481, transparent: true, opacity: 0.34 });
        const knotMesh = new THREE.Mesh(knotGeo, knotMat);
        const knotWire = new THREE.LineSegments(knotWireGeo, knotWireMat);
        coreGroup.add(knotMesh, knotWire);
        disposables.push(knotGeo, knotWireGeo, knotMat, knotWireMat);

        // 3 Concentric Orbital Rings (Emerald, Gold, Signal Orange)
        const ringSpecs = [
          { r: 2.15, tube: 0.022, col: 0x6ac298, rx: 0.82, ry: 0.35, op: 0.75 },
          { r: 2.68, tube: 0.018, col: 0xf48b57, rx: -0.58, ry: 0.9, op: 0.68 },
          { r: 3.15, tube: 0.015, col: 0x6eabed, rx: 0.24, ry: -0.45, op: 0.52 },
        ];
        const rings = ringSpecs.map((spec) => {
          const g = new THREE.TorusGeometry(spec.r, spec.tube, 10, 96);
          const m = new THREE.MeshBasicMaterial({ color: spec.col, transparent: true, opacity: spec.op });
          const mesh = new THREE.Mesh(g, m);
          mesh.rotation.set(spec.rx, spec.ry, 0);
          coreGroup.add(mesh);
          disposables.push(g, m);
          return mesh;
        });

        // Orbiting Metallic Beacon Nodes on Rings
        const nodeGeo = new THREE.SphereGeometry(0.095, 14, 14);
        const nodeMatOrange = new THREE.MeshBasicMaterial({ color: 0xffb380 });
        const nodeMatEmerald = new THREE.MeshBasicMaterial({ color: 0x72d4a6 });
        const beacons = rings.map((r, i) => {
          const m = new THREE.Mesh(nodeGeo, i === 0 ? nodeMatEmerald : nodeMatOrange);
          r.add(m);
          return { mesh: m, radius: ringSpecs[i].r, speed: 0.55 + i * 0.22, offset: i * 2.1 };
        });
        disposables.push(nodeGeo, nodeMatOrange, nodeMatEmerald);

        // 2. Undulating Full-Width Emerald-to-Amber Wire Floor Wave
        const waveGeo = new THREE.PlaneGeometry(24, 10, 46, 20);
        waveGeo.rotateX(-Math.PI / 2);
        const waveMat = new THREE.MeshBasicMaterial({
          color: 0x3b8f6b,
          wireframe: true,
          transparent: true,
          opacity: 0.24,
        });
        const wave = new THREE.Mesh(waveGeo, waveMat);
        wave.position.set(0, -1.85, -1.2);
        root.add(wave);
        disposables.push(waveGeo, waveMat);

        // 3. Ambient Depth Particle Field
        const pCount = 120;
        const pArr = new Float32Array(pCount * 3);
        for (let i = 0; i < pCount; i++) {
          pArr[i * 3] = (Math.random() - 0.35) * 18;
          pArr[i * 3 + 1] = Math.random() * 6 - 1.6;
          pArr[i * 3 + 2] = -Math.random() * 8 + 1.5;
        }
        const pGeo = new THREE.BufferGeometry();
        pGeo.setAttribute('position', new THREE.BufferAttribute(pArr, 3));
        const pMat = new THREE.PointsMaterial({ color: 0xf48b57, size: 0.085, transparent: true, opacity: 0.62 });
        const stars = new THREE.Points(pGeo, pMat);
        root.add(stars);
        disposables.push(pGeo, pMat);

        // Pointer + Scroll Visibility Progression
        let px = 0;
        let py = 0;
        const onMove = (e: PointerEvent) => {
          px = e.clientX / Math.max(1, window.innerWidth) - 0.5;
          py = e.clientY / Math.max(1, window.innerHeight) - 0.5;
        };
        window.addEventListener('pointermove', onMove, { passive: true });

        let footerProgress = 0;
        const computeFooterProgress = () => {
          const rect = el.getBoundingClientRect();
          const vh = window.innerHeight || 900;
          footerProgress = Math.max(0, Math.min(1, (vh - rect.top) / Math.max(1, rect.height + vh * 0.35)));
        };
        window.addEventListener('scroll', computeFooterProgress, { passive: true });
        computeFooterProgress();

        let inView = true;
        const io = new IntersectionObserver((ents) => { inView = ents[0]?.isIntersecting ?? true; }, { threshold: 0.01 });
        io.observe(el);

        const onResize = () => {
          if (!el) return;
          width = el.clientWidth || window.innerWidth;
          height = el.clientHeight || 480;
          camera.aspect = width / height;
          camera.updateProjectionMatrix();
          renderer.setSize(width, height);
        };
        window.addEventListener('resize', onResize);

        let elapsed = 0;
        let last = performance.now();
        let smoothProg = footerProgress;
        const animate = () => {
          const now = performance.now();
          elapsed += Math.min(0.05, (now - last) / 1000);
          last = now;
          if (!inView) return;

          smoothProg += (footerProgress - smoothProg) * 0.06;

          // Scroll-driven sculptural entrance + rotation
          coreGroup.position.y = -1.1 + smoothProg * 1.6 + Math.sin(elapsed * 0.65) * 0.14;
          coreGroup.rotation.y = elapsed * 0.24 + smoothProg * 1.2 + px * 0.45;
          coreGroup.rotation.x = Math.sin(elapsed * 0.18) * 0.2 + py * 0.22;

          rings[0].rotation.z = elapsed * 0.25;
          rings[1].rotation.x = -0.58 + elapsed * 0.18;
          rings[2].rotation.y = -0.45 - elapsed * 0.2;

          beacons.forEach((b) => {
            const ang = elapsed * b.speed + b.offset;
            b.mesh.position.set(Math.cos(ang) * b.radius, Math.sin(ang) * b.radius, 0);
          });

          const wAttr = waveGeo.attributes.position as import('three').BufferAttribute;
          for (let i = 0; i < wAttr.count; i++) {
            const x = wAttr.getX(i);
            const z = wAttr.getZ(i);
            const y = Math.sin(x * 0.42 + elapsed * 0.85 + smoothProg * 2.5) * Math.cos(z * 0.55 - elapsed * 0.45) * 0.46;
            wAttr.setY(i, y);
          }
          wAttr.needsUpdate = true;

          stars.rotation.y = elapsed * 0.03 + px * 0.08;
          camera.position.z = 10.6 - smoothProg * 1.25;
          renderer.render(scene, camera);
        };
        renderer.setAnimationLoop(animate);

        cleanup = () => {
          renderer.setAnimationLoop(null);
          io.disconnect();
          window.removeEventListener('pointermove', onMove);
          window.removeEventListener('scroll', computeFooterProgress);
          window.removeEventListener('resize', onResize);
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
  }, []);

  if (disabled) return null;

  return (
    <div className="pk-hero-canvas-wrap absolute inset-0 overflow-hidden pointer-events-none" aria-hidden="true">
      <div ref={hostRef} className="absolute inset-0 h-full w-full" />
      {/* Balanced Left-to-Right Readability Scrim — preserves vivid right 3D sculpture! */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'linear-gradient(90deg, rgba(16,17,18,0.92) 0%, rgba(16,17,18,0.78) 48%, rgba(16,17,18,0.34) 80%, rgba(16,17,18,0.46) 100%), linear-gradient(180deg, rgba(16,17,18,0.72) 0%, transparent 28%, transparent 78%, rgba(16,17,18,0.78) 100%)',
        }}
      />
    </div>
  );
}
