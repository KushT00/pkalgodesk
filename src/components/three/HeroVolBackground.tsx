import { useEffect, useRef, useState } from 'react';
import { Pause, Play, Waves } from 'lucide-react';
import { playTick, playPulse } from '@/lib/sound';

type RegimePreset = 'calm' | 'skew' | 'expiry';

const PRESETS: Record<RegimePreset, { label: string; amp: number; skew: number; speed: number; freq: number }> = {
  calm:   { label: 'Quant Wave', amp: 0.92, skew: 0.34, speed: 0.62, freq: 1.0 },
  skew:   { label: 'Steep Skew', amp: 1.18, skew: 0.72, speed: 0.55, freq: 1.2 },
  expiry: { label: '0DTE Pulse', amp: 1.08, skew: 0.48, speed: 1.02, freq: 1.48 },
};

/**
 * Full-bleed live WebGL Implied-Volatility Surface background:
 * Recreates the shallow-DoF emerald-to-amber triangulated mesh + metallic vertex nodes
 * + subtle blueprint crosshair floor plane directly behind the Hero copy.
 */
export default function HeroVolBackground() {
  const hostRef = useRef<HTMLDivElement>(null);
  const [fallback, setFallback] = useState(false);

  useEffect(() => {
    const el = hostRef.current;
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

        let width = el.clientWidth || window.innerWidth;
        let height = el.clientHeight || 640;

        const renderer = new THREE.WebGLRenderer({
          antialias: true,
          alpha: true,
          powerPreference: 'high-performance',
        });
        renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
        renderer.setSize(width, height);
        renderer.toneMapping = THREE.ACESFilmicToneMapping;
        renderer.toneMappingExposure = 1.08;
        el.innerHTML = '';
        el.appendChild(renderer.domElement);

        const scene = new THREE.Scene();

        const camera = new THREE.PerspectiveCamera(34, width / height, 0.2, 60);
        camera.position.set(1.8, 3.05, 8.8);
        camera.lookAt(0.55, 0.15, -0.8);

        // Live controllable state
        const ctrl = {
          paused: false,
          preset: 'calm' as RegimePreset,
          amp: PRESETS.calm.amp,
          skew: PRESETS.calm.skew,
          speed: PRESETS.calm.speed,
          freq: PRESETS.calm.freq,
          isLight: document.documentElement.classList.contains('light'),
        };

        // ── Parametric Triangulated Volatility Surface ──
        const segX = 48;
        const segZ = 34;
        const sizeX = 16.5;
        const sizeZ = 11.4;

        const geo = new THREE.PlaneGeometry(sizeX, sizeZ, segX, segZ);
        geo.rotateX(-Math.PI / 2);

        const uniforms = {
          uTime: { value: 0 },
          uAmp: { value: ctrl.amp },
          uSkew: { value: ctrl.skew },
          uFreq: { value: ctrl.freq },
          uIsLight: { value: ctrl.isLight ? 1.0 : 0.0 },
          uFocusDist: { value: 9.2 },
          uPixelRatio: { value: Math.min(window.devicePixelRatio || 1, 2) },
        };

        const waveGlsl = /* glsl */ `
          float surfaceHeight(vec2 xz, float t, float amp, float skew, float freq) {
            float xn = xz.x * 0.26 * freq;
            float zn = xz.y * 0.30 * freq;
            float ridgeA = sin(xn * 2.15 + t * 0.85) * cos(zn * 1.95 - t * 0.55);
            float ridgeB = cos(xn * 1.4 - zn * 1.6 + t * 0.42) * 0.72;
            float smile = pow(abs(xz.x) * 0.115, 2.0) * 1.25;
            float wingSkew = -xz.x * 0.045 * skew;
            float mound = exp(-dot(xz - vec2(1.4, -0.5), xz - vec2(1.4, -0.5)) * 0.065) * 0.92;
            float ripple = sin(length(xz * vec2(0.8, 1.05)) * 1.05 - t * 0.9) * 0.22;
            return (ridgeA * 0.62 + ridgeB * 0.52 + smile + wingSkew + mound + ripple) * amp - 0.15;
          }
        `;

        // 1. Translucent emerald-to-amber facet membrane
        const facetMat = new THREE.ShaderMaterial({
          transparent: true,
          depthWrite: false,
          side: THREE.DoubleSide,
          uniforms,
          vertexShader: /* glsl */ `
            uniform float uTime, uAmp, uSkew, uFreq;
            varying float vHeight;
            varying float vCamDist;
            varying vec2 vXz;
            ${waveGlsl}
            void main() {
              vec3 p = position;
              float h = surfaceHeight(p.xz, uTime, uAmp, uSkew, uFreq);
              p.y = h;
              vHeight = h;
              vXz = p.xz;
              vec4 mvPos = modelViewMatrix * vec4(p, 1.0);
              vCamDist = -mvPos.z;
              gl_Position = projectionMatrix * mvPos;
            }
          `,
          fragmentShader: /* glsl */ `
            uniform float uIsLight, uFocusDist;
            varying float vHeight;
            varying float vCamDist;
            varying vec2 vXz;
            void main() {
              float t = clamp((vHeight + 0.85) / 2.25, 0.0, 1.0);
              vec3 colLow  = mix(vec3(0.08, 0.34, 0.26), vec3(0.11, 0.42, 0.31), uIsLight);
              vec3 colMid  = mix(vec3(0.55, 0.52, 0.30), vec3(0.76, 0.44, 0.18), uIsLight);
              vec3 colHigh = mix(vec3(0.91, 0.36, 0.13), vec3(0.84, 0.31, 0.10), uIsLight);
              vec3 col = t < 0.52 ? mix(colLow, colMid, t / 0.52) : mix(colMid, colHigh, (t - 0.52) / 0.48);

              float edgeFade = 1.0 - smoothstep(4.2, 8.2, length(vXz * vec2(0.82, 1.15)));
              float dofFade = 1.0 - smoothstep(0.5, 7.6, abs(vCamDist - uFocusDist)) * 0.65;
              float alpha = (mix(0.16, 0.13, uIsLight) + t * 0.12) * edgeFade * dofFade;
              gl_FragColor = vec4(col, alpha);
              #include <tonemapping_fragment>
              #include <colorspace_fragment>
            }
          `,
        });
        const facetMesh = new THREE.Mesh(geo, facetMat);
        facetMesh.frustumCulled = false;

        // 2. Crisp glowing wireframe mesh (triangulated struts)
        const wireGeo = new THREE.WireframeGeometry(geo);
        const wireMat = new THREE.ShaderMaterial({
          transparent: true,
          depthWrite: false,
          uniforms,
          vertexShader: /* glsl */ `
            uniform float uTime, uAmp, uSkew, uFreq;
            varying float vHeight;
            varying float vCamDist;
            varying vec2 vXz;
            ${waveGlsl}
            void main() {
              vec3 p = position;
              float h = surfaceHeight(p.xz, uTime, uAmp, uSkew, uFreq);
              p.y = h;
              vHeight = h;
              vXz = p.xz;
              vec4 mvPos = modelViewMatrix * vec4(p, 1.0);
              vCamDist = -mvPos.z;
              gl_Position = projectionMatrix * mvPos;
            }
          `,
          fragmentShader: /* glsl */ `
            uniform float uIsLight, uFocusDist;
            varying float vHeight;
            varying float vCamDist;
            varying vec2 vXz;
            void main() {
              float t = clamp((vHeight + 0.85) / 2.25, 0.0, 1.0);
              vec3 emerald = mix(vec3(0.32, 0.72, 0.56), vec3(0.16, 0.48, 0.34), uIsLight);
              vec3 gold    = mix(vec3(0.95, 0.68, 0.36), vec3(0.76, 0.39, 0.14), uIsLight);
              vec3 ember   = mix(vec3(0.98, 0.42, 0.18), vec3(0.82, 0.28, 0.09), uIsLight);
              vec3 col = t < 0.48 ? mix(emerald, gold, t / 0.48) : mix(gold, ember, (t - 0.48) / 0.52);

              float edgeFade = 1.0 - smoothstep(4.2, 8.2, length(vXz * vec2(0.82, 1.15)));
              float focus = 1.0 - smoothstep(0.0, 6.2, abs(vCamDist - uFocusDist));
              float alpha = mix(0.18, mix(0.88, 0.64, uIsLight), focus) * edgeFade;
              gl_FragColor = vec4(col, alpha);
              #include <tonemapping_fragment>
              #include <colorspace_fragment>
            }
          `,
        });
        const wireLines = new THREE.LineSegments(wireGeo, wireMat);
        wireLines.frustumCulled = false;

        // 3. Metallic glowing vertex spheres with shallow Depth-of-Field bokeh blur!
        const ptsMat = new THREE.ShaderMaterial({
          transparent: true,
          depthWrite: false,
          uniforms,
          vertexShader: /* glsl */ `
            uniform float uTime, uAmp, uSkew, uFreq, uFocusDist, uPixelRatio;
            varying float vHeight;
            varying float vBlur;
            varying vec2 vXz;
            ${waveGlsl}
            void main() {
              vec3 p = position;
              float h = surfaceHeight(p.xz, uTime, uAmp, uSkew, uFreq);
              p.y = h;
              vHeight = h;
              vXz = p.xz;
              vec4 mvPos = modelViewMatrix * vec4(p, 1.0);
              float dist = -mvPos.z;
              float coc = clamp(abs(dist - uFocusDist) / 5.2, 0.0, 1.0);
              vBlur = coc;
              float baseSize = mix(7.2, 19.5, coc) * (0.82 + clamp(h + 0.5, 0.0, 1.5) * 0.28);
              gl_PointSize = baseSize * (7.2 / max(1.0, dist)) * uPixelRatio;
              gl_Position = projectionMatrix * mvPos;
            }
          `,
          fragmentShader: /* glsl */ `
            uniform float uIsLight;
            varying float vHeight;
            varying float vBlur;
            varying vec2 vXz;
            void main() {
              vec2 c = gl_PointCoord - 0.5;
              float r = length(c);
              if (r > 0.5) discard;

              float t = clamp((vHeight + 0.85) / 2.25, 0.0, 1.0);
              vec3 emerald = mix(vec3(0.42, 0.82, 0.64), vec3(0.18, 0.50, 0.36), uIsLight);
              vec3 gold    = mix(vec3(0.99, 0.78, 0.48), vec3(0.84, 0.42, 0.16), uIsLight);
              vec3 ember   = mix(vec3(1.00, 0.48, 0.22), vec3(0.88, 0.32, 0.10), uIsLight);
              vec3 col = t < 0.45 ? mix(emerald, gold, t / 0.45) : mix(gold, ember, (t - 0.45) / 0.55);

              // Subtle metallic specular highlight inside sharp spheres
              float spec = smoothstep(0.32, 0.02, length(c - vec2(-0.12, -0.14))) * (1.0 - vBlur) * 0.55;
              col += vec3(spec * mix(1.0, 0.55, uIsLight));

              // Soften circle edge dynamically with DoF blur (circle of confusion)
              float edge = mix(0.08, 0.38, vBlur);
              float disc = 1.0 - smoothstep(0.5 - edge, 0.5, r);
              float edgeFade = 1.0 - smoothstep(4.0, 7.8, length(vXz * vec2(0.82, 1.15)));
              float alpha = disc * mix(mix(0.96, 0.78, uIsLight), 0.22, vBlur) * edgeFade;
              gl_FragColor = vec4(col, alpha);
              #include <tonemapping_fragment>
              #include <colorspace_fragment>
            }
          `,
        });
        const nodes = new THREE.Points(geo, ptsMat);
        nodes.frustumCulled = false;

        // 4. Blueprint coordinate floor plane with crisp crosshairs & fade
        const floorGeo = new THREE.PlaneGeometry(24, 18, 1, 1);
        floorGeo.rotateX(-Math.PI / 2);
        const floorMat = new THREE.ShaderMaterial({
          transparent: true,
          depthWrite: false,
          uniforms: { uIsLight: uniforms.uIsLight },
          vertexShader: /* glsl */ `
            varying vec2 vUv;
            varying vec2 vPos;
            void main() {
              vUv = uv;
              vPos = position.xz;
              gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
            }
          `,
          fragmentShader: /* glsl */ `
            uniform float uIsLight;
            varying vec2 vPos;
            void main() {
              vec2 g = abs(fract(vPos * 0.65 - 0.5) - 0.5) / fwidth(vPos * 0.65);
              float line = 1.0 - min(min(g.x, g.y), 1.0);

              vec2 cell = abs(fract(vPos * 0.65 + 0.5) - 0.5);
              float crossH = step(cell.x, 0.045) * step(cell.y, 0.008);
              float crossV = step(cell.y, 0.045) * step(cell.x, 0.008);
              float crossMark = max(crossH, crossV);

              float fade = 1.0 - smoothstep(3.5, 10.2, length(vPos * vec2(0.85, 1.05)));
              vec3 gridCol = mix(vec3(0.45, 0.52, 0.58), vec3(0.18, 0.14, 0.16), uIsLight);
              vec3 markCol = mix(vec3(0.91, 0.48, 0.28), vec3(0.76, 0.30, 0.12), uIsLight);
              float a = (line * mix(0.24, 0.12, uIsLight) + crossMark * mix(0.42, 0.22, uIsLight)) * fade;
              vec3 col = mix(gridCol, markCol, crossMark * 0.65);
              gl_FragColor = vec4(col, a);
              #include <tonemapping_fragment>
              #include <colorspace_fragment>
            }
          `,
        });
        const floor = new THREE.Mesh(floorGeo, floorMat);
        floor.position.y = -1.65;

        const group = new THREE.Group();
        group.position.set(1.15, -0.05, -0.8);
        group.rotation.y = -0.26;
        group.add(floor, facetMesh, wireLines, nodes);
        scene.add(group);

        // Pointer parallax + scroll-linked camera dolly
        let targetRx = 0;
        let targetRy = -0.26;
        let scrollProg = 0;
        const onPointerMove = (e: PointerEvent) => {
          const nx = e.clientX / Math.max(1, window.innerWidth) - 0.5;
          const ny = e.clientY / Math.max(1, window.innerHeight) - 0.5;
          targetRy = -0.26 + nx * 0.22;
          targetRx = ny * 0.08;
        };
        const onScroll = () => {
          scrollProg = Math.max(0, Math.min(1, window.scrollY / Math.max(1, el.clientHeight || 680)));
        };
        window.addEventListener('pointermove', onPointerMove, { passive: true });
        window.addEventListener('scroll', onScroll, { passive: true });
        onScroll();

        // Theme listener
        const syncTheme = () => {
          ctrl.isLight = document.documentElement.classList.contains('light');
          uniforms.uIsLight.value = ctrl.isLight ? 1.0 : 0.0;
        };
        window.addEventListener('pk-theme-change', syncTheme);

        // Interactive Hero Controls event listener
        const onCtrl = (e: Event) => {
          const detail = (e as CustomEvent<{ paused?: boolean; preset?: RegimePreset }>).detail || {};
          if (typeof detail.paused === 'boolean') ctrl.paused = detail.paused;
          if (detail.preset && PRESETS[detail.preset]) {
            ctrl.preset = detail.preset;
            ctrl.amp = PRESETS[detail.preset].amp;
            ctrl.skew = PRESETS[detail.preset].skew;
            ctrl.speed = PRESETS[detail.preset].speed;
            ctrl.freq = PRESETS[detail.preset].freq;
          }
        };
        window.addEventListener('pk-hero-ctrl', onCtrl);

        // Pause rendering when hero scrolled completely off-screen
        let inView = true;
        const io = new IntersectionObserver(
          (entries) => { inView = entries[0]?.isIntersecting ?? true; },
          { threshold: 0.01 }
        );
        io.observe(el);

        const onResize = () => {
          if (!el) return;
          width = el.clientWidth || window.innerWidth;
          height = el.clientHeight || 640;
          camera.aspect = width / height;
          camera.updateProjectionMatrix();
          const pr = Math.min(window.devicePixelRatio || 1, 2);
          renderer.setPixelRatio(pr);
          renderer.setSize(width, height);
          uniforms.uPixelRatio.value = pr;
        };
        window.addEventListener('resize', onResize);

        let elapsed = 0;
        let smoothScroll = 0;
        let last = performance.now();
        const animate = () => {
          const now = performance.now();
          const dt = Math.min(0.05, (now - last) / 1000);
          last = now;
          if (!inView) return;

          smoothScroll += (scrollProg - smoothScroll) * 0.06;
          if (!ctrl.paused) elapsed += dt * ctrl.speed;
          uniforms.uTime.value = elapsed + smoothScroll * 1.4;
          uniforms.uAmp.value += (ctrl.amp - uniforms.uAmp.value) * 0.06;
          uniforms.uSkew.value += (ctrl.skew - uniforms.uSkew.value) * 0.06;
          uniforms.uFreq.value += (ctrl.freq - uniforms.uFreq.value) * 0.06;

          camera.position.z = 8.8 - smoothScroll * 1.85;
          camera.position.y = 3.05 + smoothScroll * 0.72;
          group.position.y = -0.05 - smoothScroll * 0.55;
          group.rotation.y += (targetRy + smoothScroll * 0.28 + Math.sin(elapsed * 0.22) * 0.05 - group.rotation.y) * 0.04;
          group.rotation.x += (targetRx + smoothScroll * 0.14 - group.rotation.x) * 0.04;
          renderer.render(scene, camera);
        };
        renderer.setAnimationLoop(animate);

        cleanup = () => {
          renderer.setAnimationLoop(null);
          io.disconnect();
          window.removeEventListener('pointermove', onPointerMove);
          window.removeEventListener('scroll', onScroll);
          window.removeEventListener('resize', onResize);
          window.removeEventListener('pk-theme-change', syncTheme);
          window.removeEventListener('pk-hero-ctrl', onCtrl);
          geo.dispose();
          wireGeo.dispose();
          floorGeo.dispose();
          facetMat.dispose();
          wireMat.dispose();
          ptsMat.dispose();
          floorMat.dispose();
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
    <div className="pk-hero-canvas-wrap absolute inset-0 overflow-hidden pointer-events-none" aria-hidden="true">
      <div ref={hostRef} className="absolute inset-0 h-full w-full">
        {fallback && (
          <img
            src="/brand/hero-vol-fallback.jpg"
            alt=""
            className="h-full w-full object-cover opacity-55"
          />
        )}
      </div>
      {/* Readability & Edge Vignette Scrim */}
      <div className="pk-hero-scrim absolute inset-0" />
    </div>
  );
}

/** Minimal translucent glass control dock floating over the open hero canvas */
export function HeroSurfaceDock() {
  const [preset, setPreset] = useState<RegimePreset>('calm');
  const [paused, setPaused] = useState(false);

  const selectPreset = (p: RegimePreset) => {
    setPreset(p);
    playTick();
    window.dispatchEvent(new CustomEvent('pk-hero-ctrl', { detail: { preset: p } }));
  };

  const togglePause = () => {
    const next = !paused;
    setPaused(next);
    playPulse();
    window.dispatchEvent(new CustomEvent('pk-hero-ctrl', { detail: { paused: next } }));
  };

  return (
    <div
      className="w-full max-w-[360px] rounded-[22px] p-4 sm:p-5 space-y-4"
      style={{
        background: 'var(--glass-menu-bg)',
        backdropFilter: 'blur(22px) saturate(180%)',
        WebkitBackdropFilter: 'blur(22px) saturate(180%)',
        boxShadow: 'var(--shadow-float), inset 0 1px 0 rgba(255,255,255,0.12), inset 0 0 0 1px var(--hair)',
      }}
    >
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <Waves size={14} style={{ color: 'var(--accent-ink)' }} />
          <span className="font-mono text-[10.5px] uppercase tracking-[0.09em] font-semibold" style={{ color: 'var(--fg)' }}>
            Live WebGL IV Surface
          </span>
        </div>
        <button
          type="button"
          onClick={togglePause}
          aria-label={paused ? 'Resume 3D surface wave' : 'Pause 3D surface wave'}
          className="inline-flex items-center gap-1 rounded-full px-2.5 py-1 font-mono text-[10px] font-semibold border-0 cursor-pointer transition-colors"
          style={{
            background: paused ? 'var(--neutral-wash)' : 'var(--up-wash)',
            color: paused ? 'var(--fg-2)' : 'var(--up)',
            boxShadow: `inset 0 0 0 1px ${paused ? 'var(--hair)' : 'var(--up-edge)'}`,
          }}
        >
          {paused ? <Play size={10} /> : <Pause size={10} />}
          {paused ? 'Paused' : 'Live'}
        </button>
      </div>

      {/* Regime preset pills */}
      <div className="grid grid-cols-3 gap-1 p-1 rounded-[12px]" style={{ background: 'var(--neutral-wash)', boxShadow: 'inset 0 0 0 var(--hair-w) var(--hair-soft)' }}>
        {(Object.keys(PRESETS) as RegimePreset[]).map((k) => (
          <button
            key={k}
            type="button"
            onClick={() => selectPreset(k)}
            className="rounded-[9px] py-1.5 px-1.5 font-mono text-[10px] font-semibold border-0 cursor-pointer transition-all whitespace-nowrap"
            style={
              preset === k
                ? { background: 'var(--accent)', color: 'var(--on-accent)', boxShadow: '0 4px 10px -4px rgba(232,93,34,0.8)' }
                : { background: 'transparent', color: 'var(--fg-2)' }
            }
          >
            {PRESETS[k].label}
          </button>
        ))}
      </div>

      {/* Quick jump module shortcuts */}
      <div className="flex flex-wrap gap-1.5 pt-2 border-t" style={{ borderColor: 'var(--hair-soft)' }}>
        {[
          { label: 'Option Chain', href: '/options-terminal/option-chain' },
          { label: 'GEX Profile', href: '/options-terminal/gex-gamma-exposure' },
          { label: 'Vol Suite', href: '/options-terminal/volatility-analytics' },
          { label: 'Backtester', href: '/options-terminal/options-backtester' },
        ].map((item) => (
          <a
            key={item.href}
            href={item.href}
            className="rounded-full px-2.5 py-1 text-[11px] font-medium no-underline transition-colors hover:bg-[var(--accent-wash)] hover:text-[var(--accent-ink)]"
            style={{ background: 'var(--neutral-wash)', color: 'var(--fg-2)', boxShadow: 'inset 0 0 0 var(--hair-w) var(--hair)' }}
          >
            {item.label} →
          </a>
        ))}
      </div>
    </div>
  );
}
