import { useEffect, useRef, useState } from "react";

/**
 * Interactive 3D model of the RevuTAP acrylic stand, built in code with three.js (no scan),
 * lit like a dark product studio. It tilts towards the cursor anywhere on screen (or a finger
 * dragged over it) within about ±20° left/right and ±10° up/down, so the back is never shown,
 * and eases back to rest.
 *
 * Lighting is deliberately simple and predictable on every GPU: the printed insert is unlit
 * (true colours), and the acrylic's gloss is a soft highlight band that slides as it tilts,
 * plus fine edge highlights, instead of a bright environment map that can blow out the print.
 *
 * three.js only downloads when the viewer scrolls near; a flat image shows until then
 * (and stays if WebGL is unavailable).
 * Real size (approx.): A5 insert 14.85 × 21 cm in an acrylic L-stand 16 × 22.5 cm, 8 cm base,
 * leaning back about 14°. Units below are centimetres.
 */

export const INSERTS = {
  navy: { label: "Black", src: "/product/insert-navy.jpg" },
  white: { label: "White", src: "/product/insert-white.jpg" },
} as const;
export type Version = keyof typeof INSERTS;

const MAX_YAW = (20 * Math.PI) / 180;
const MAX_PITCH = (10 * Math.PI) / 180;
const REST_YAW = -0.24;
const REST_PITCH = 0.05;

export function Stand3D({ version, className = "" }: { version: Version; className?: string }) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const setInsertRef = useRef<((v: Version) => void) | null>(null);
  const versionRef = useRef(version);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    versionRef.current = version;
    setInsertRef.current?.(version);
  }, [version]);

  useEffect(() => {
    const wrap = wrapRef.current;
    const canvas = canvasRef.current;
    if (!wrap || !canvas) return;
    let disposed = false;
    let cleanup = () => {};

    const start = async () => {
      const THREE = await import("three");
      if (disposed) return;

      let renderer: InstanceType<typeof THREE.WebGLRenderer>;
      try {
        renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
      } catch {
        return; // No WebGL: keep the flat image.
      }
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
      renderer.outputColorSpace = THREE.SRGBColorSpace;
      renderer.toneMapping = THREE.NoToneMapping;

      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(30, 1, 1, 200);
      camera.position.set(0, 7, 52);
      camera.lookAt(0, -0.5, 0);

      // ---- Geometry -------------------------------------------------------
      const W = 16; // panel width
      const L = 22.5; // panel length above the bend
      const B = 8; // base depth
      const T = 0.3; // acrylic thickness
      const R = 1; // bend radius
      const A = (14 * Math.PI) / 180; // lean back

      // Centre line of the bent sheet in side view: (x = distance behind the front, y = height).
      const line: [number, number][] = [];
      for (let i = 0; i <= 8; i++) line.push([B - (B * i) / 8, 0]);
      const from = -Math.PI / 2;
      const to = -Math.PI - A;
      for (let i = 1; i <= 16; i++) {
        const th = from + ((to - from) * i) / 16;
        line.push([R * Math.cos(th), R + R * Math.sin(th)]);
      }
      const p = line[line.length - 1]!;
      const dir: [number, number] = [Math.sin(A), Math.cos(A)];
      for (let i = 1; i <= 12; i++) {
        const s = (L * i) / 12;
        line.push([p[0] + dir[0] * s, p[1] + dir[1] * s]);
      }
      const outer: [number, number][] = [];
      const inner: [number, number][] = [];
      line.forEach((pt, i) => {
        const a = line[Math.max(0, i - 1)]!;
        const b = line[Math.min(line.length - 1, i + 1)]!;
        const tx = b[0] - a[0];
        const ty = b[1] - a[1];
        const len = Math.hypot(tx, ty) || 1;
        const nx = -ty / len;
        const ny = tx / len;
        outer.push([pt[0] + (nx * T) / 2, pt[1] + (ny * T) / 2]);
        inner.push([pt[0] - (nx * T) / 2, pt[1] - (ny * T) / 2]);
      });
      const shape = new THREE.Shape();
      outer.forEach(([x, y], i) => (i ? shape.lineTo(x, y) : shape.moveTo(x, y)));
      [...inner].reverse().forEach(([x, y]) => shape.lineTo(x, y));
      shape.closePath();
      const bodyGeo = new THREE.ExtrudeGeometry(shape, { depth: W, bevelEnabled: false });
      // Shape x (behind) -> world -z, extrusion -> world x.
      bodyGeo.rotateY(Math.PI / 2);
      bodyGeo.translate(-W / 2, 0, 0);

      const stand = new THREE.Group();

      // Acrylic: a faint, cool tint plus crisp edge highlights.
      const acrylic = new THREE.MeshBasicMaterial({
        color: 0xbfd8ff,
        transparent: true,
        opacity: 0.07,
        depthWrite: false,
        side: THREE.DoubleSide,
      });
      const body = new THREE.Mesh(bodyGeo, acrylic);
      body.renderOrder = 2;
      stand.add(body);
      const edgesGeo = new THREE.EdgesGeometry(bodyGeo, 25);
      const edgeMat = new THREE.LineBasicMaterial({
        color: 0xdbe8ff,
        transparent: true,
        opacity: 0.45,
        depthWrite: false,
      });
      const edges = new THREE.LineSegments(edgesGeo, edgeMat);
      edges.renderOrder = 4;
      stand.add(edges);

      // Panel frame: centre of the straight part, and the direction facing the viewer.
      const mid: [number, number] = [p[0] + (dir[0] * L) / 2, p[1] + (dir[1] * L) / 2];
      const front: [number, number] = [-Math.cos(A), Math.sin(A)];
      const at = (off: number) =>
        new THREE.Vector3(0, mid[1] + front[1] * off, -(mid[0] + front[0] * off));

      // The printed insert, unlit so the colours stay true.
      const loader = new THREE.TextureLoader();
      const textures: Partial<Record<Version, InstanceType<typeof THREE.Texture>>> = {};
      const loadTex = (v: Version) => {
        if (!textures[v]) {
          const t = loader.load(INSERTS[v].src);
          t.colorSpace = THREE.SRGBColorSpace;
          t.anisotropy = renderer.capabilities.getMaxAnisotropy();
          textures[v] = t;
        }
        return textures[v]!;
      };
      const insertMat = new THREE.MeshBasicMaterial({
        map: loadTex(versionRef.current),
        toneMapped: false,
      });
      const insertGeo = new THREE.PlaneGeometry(14.85, 21);
      const insert = new THREE.Mesh(insertGeo, insertMat);
      insert.position.copy(at(T / 2 + 0.05));
      insert.rotation.x = -A;
      insert.renderOrder = 1;
      stand.add(insert);

      // Front cover: a soft highlight band that slides across as the stand tilts.
      const bandCanvas = document.createElement("canvas");
      bandCanvas.width = bandCanvas.height = 512;
      const bg = bandCanvas.getContext("2d")!;
      const band = bg.createLinearGradient(0, 512, 512, 0);
      band.addColorStop(0.0, "rgba(255,255,255,0)");
      band.addColorStop(0.42, "rgba(255,255,255,0)");
      band.addColorStop(0.5, "rgba(255,255,255,0.55)");
      band.addColorStop(0.56, "rgba(255,255,255,0.12)");
      band.addColorStop(0.62, "rgba(255,255,255,0)");
      band.addColorStop(1.0, "rgba(255,255,255,0)");
      bg.fillStyle = band;
      bg.fillRect(0, 0, 512, 512);
      const bandTex = new THREE.CanvasTexture(bandCanvas);
      bandTex.wrapS = bandTex.wrapT = THREE.ClampToEdgeWrapping;
      const coverMat = new THREE.MeshBasicMaterial({
        map: bandTex,
        transparent: true,
        opacity: 0.3,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
        toneMapped: false,
      });
      const coverGeo = new THREE.PlaneGeometry(15.2, 21.4);
      const cover = new THREE.Mesh(coverGeo, coverMat);
      cover.position.copy(at(T / 2 + 0.2));
      cover.rotation.x = -A;
      cover.renderOrder = 3;
      stand.add(cover);

      // Soft pool of light on the "table" under the stand.
      const gc = document.createElement("canvas");
      gc.width = gc.height = 256;
      const gg = gc.getContext("2d")!;
      const glow = gg.createRadialGradient(128, 128, 8, 128, 128, 128);
      glow.addColorStop(0, "rgba(140,170,255,0.22)");
      glow.addColorStop(0.5, "rgba(80,110,220,0.08)");
      glow.addColorStop(1, "rgba(0,0,0,0)");
      gg.fillStyle = glow;
      gg.fillRect(0, 0, 256, 256);
      const glowTex = new THREE.CanvasTexture(gc);
      const floorMat = new THREE.MeshBasicMaterial({
        map: glowTex,
        transparent: true,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
      });
      const floorGeo = new THREE.PlaneGeometry(W * 1.9, B * 2.6);
      const floor = new THREE.Mesh(floorGeo, floorMat);
      floor.rotation.x = -Math.PI / 2;
      floor.position.set(0, -0.25, -B / 2 + 1.5);
      stand.add(floor);

      // Centre the stand so it tilts around itself.
      const pivot = new THREE.Group();
      stand.position.set(0, -11.5, 2);
      pivot.add(stand);
      scene.add(pivot);

      setInsertRef.current = (v) => {
        insertMat.map = loadTex(v);
        insertMat.needsUpdate = true;
      };

      // ---- Interaction ----------------------------------------------------
      let targetYaw = REST_YAW;
      let targetPitch = REST_PITCH;
      let yaw = REST_YAW;
      let pitch = REST_PITCH;
      let lastMove = -1e9;
      let visible = true;

      // Follow the cursor anywhere on screen, measured from the stand's centre.
      const onMove = (e: PointerEvent) => {
        if (!visible) return;
        if (e.pointerType !== "mouse" && !wrap.contains(e.target as Node)) return;
        const r = wrap.getBoundingClientRect();
        const cx = r.left + r.width / 2;
        const cy = r.top + r.height / 2;
        const nx = Math.max(-1, Math.min(1, (e.clientX - cx) / (window.innerWidth / 2)));
        const ny = Math.max(-1, Math.min(1, (e.clientY - cy) / (window.innerHeight / 2)));
        targetYaw = nx * MAX_YAW;
        targetPitch = ny * MAX_PITCH;
        lastMove = performance.now();
      };
      const onRelease = () => {
        targetYaw = REST_YAW;
        targetPitch = REST_PITCH;
        lastMove = -1e9;
      };
      const onTouchEnd = (e: PointerEvent) => {
        if (e.pointerType !== "mouse") onRelease();
      };
      window.addEventListener("pointermove", onMove, { passive: true });
      window.addEventListener("pointerdown", onMove, { passive: true });
      window.addEventListener("pointerup", onTouchEnd);
      window.addEventListener("pointercancel", onRelease);
      document.documentElement.addEventListener("mouseleave", onRelease);

      const resize = () => {
        const { clientWidth: w, clientHeight: h } = wrap;
        if (!w || !h) return;
        renderer.setSize(w, h, false);
        camera.aspect = w / h;
        // Keep the whole stand in frame on narrow screens.
        const fit = w / h < 0.8 ? 0.8 / (w / h) : 1;
        camera.position.z = 47 * fit;
        camera.updateProjectionMatrix();
      };
      const ro = new ResizeObserver(resize);
      ro.observe(wrap);
      resize();

      const io = new IntersectionObserver(([e]) => {
        visible = !!e?.isIntersecting;
        if (!visible) onRelease();
      });
      io.observe(wrap);

      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      let raf = 0;
      const t0 = performance.now();
      const tick = (now: number) => {
        raf = requestAnimationFrame(tick);
        if (!visible) return;
        const idle = now - lastMove > 2500 && !reduced;
        const swayYaw = idle ? Math.sin((now - t0) / 2400) * 0.12 : 0;
        const swayPitch = idle ? Math.sin((now - t0) / 3300) * 0.03 : 0;
        const k = reduced ? 1 : 0.06;
        yaw += (targetYaw + swayYaw - yaw) * k;
        pitch += (targetPitch + swayPitch - pitch) * k;
        pivot.rotation.set(pitch, yaw, 0);
        // Slide the highlight band with the tilt, like light catching the acrylic.
        bandTex.offset.set(-0.15 - yaw * 1.1, pitch * 1.2);
        renderer.render(scene, camera);
      };
      raf = requestAnimationFrame(tick);
      setReady(true);

      cleanup = () => {
        cancelAnimationFrame(raf);
        ro.disconnect();
        io.disconnect();
        window.removeEventListener("pointermove", onMove);
        window.removeEventListener("pointerdown", onMove);
        window.removeEventListener("pointerup", onTouchEnd);
        window.removeEventListener("pointercancel", onRelease);
        document.documentElement.removeEventListener("mouseleave", onRelease);
        Object.values(textures).forEach((t) => t?.dispose());
        [bandTex, glowTex].forEach((t) => t.dispose());
        [bodyGeo, edgesGeo, insertGeo, coverGeo, floorGeo].forEach((g) => g.dispose());
        [acrylic, edgeMat, insertMat, coverMat, floorMat].forEach((m) => m.dispose());
        renderer.dispose();
      };
    };

    // Only download three.js when the viewer comes near.
    const lazy = new IntersectionObserver(
      ([e]) => {
        if (e?.isIntersecting) {
          lazy.disconnect();
          void start();
        }
      },
      { rootMargin: "300px" },
    );
    lazy.observe(wrap);

    return () => {
      disposed = true;
      lazy.disconnect();
      cleanup();
    };
  }, []);

  return (
    <div ref={wrapRef} className={`touch-pan-y select-none ${className || "relative"}`}>
      {/* Flat image until the 3D stand is ready (and if WebGL is unavailable) */}
      <img
        src={INSERTS[version].src}
        alt={`RevuTAP stand insert, ${INSERTS[version].label.toLowerCase()} version`}
        className={`absolute left-1/2 top-1/2 h-[72%] -translate-x-1/2 -translate-y-1/2 rounded-md shadow-2xl transition-opacity duration-700 ${
          ready ? "opacity-0" : "opacity-100"
        }`}
      />
      <canvas
        ref={canvasRef}
        className={`absolute inset-0 h-full w-full transition-opacity duration-1000 ${
          ready ? "opacity-100" : "opacity-0"
        }`}
        aria-label="Interactive 3D model of the RevuTAP acrylic NFC review stand"
        role="img"
      />
    </div>
  );
}
