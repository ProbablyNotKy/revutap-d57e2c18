import { useEffect, useRef, useState } from "react";

/**
 * Interactive 3D model of the RevuTAP acrylic stand, built in code with three.js (no scan).
 * The stand tilts towards the cursor (or finger) within about ±20° left/right and ±10° up/down,
 * so the back is never shown, and eases back to rest when the pointer leaves.
 * three.js is only downloaded when the viewer scrolls near, and a flat image shows until then
 * (and stays if WebGL is unavailable).
 *
 * Real size (approx.): A5 insert 14.85 × 21 cm in an acrylic L-stand 16 × 22.5 cm, 8 cm base,
 * leaning back about 14°. Units below are centimetres.
 */

const INSERTS = {
  navy: { label: "Black", src: "/product/insert-navy.jpg" },
  white: { label: "White", src: "/product/insert-white.jpg" },
} as const;
type Version = keyof typeof INSERTS;

const MAX_YAW = (20 * Math.PI) / 180;
const MAX_PITCH = (10 * Math.PI) / 180;
const REST_YAW = -0.22;
const REST_PITCH = 0.04;

export function Stand3D() {
  const wrapRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const setInsertRef = useRef<((v: Version) => void) | null>(null);
  const [version, setVersion] = useState<Version>("navy");
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const wrap = wrapRef.current;
    const canvas = canvasRef.current;
    if (!wrap || !canvas) return;
    let disposed = false;
    let cleanup = () => {};

    const start = async () => {
      const THREE = await import("three");
      const { RoomEnvironment } =
        await import("three/examples/jsm/environments/RoomEnvironment.js");
      if (disposed) return;

      let renderer: InstanceType<typeof THREE.WebGLRenderer>;
      try {
        renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
      } catch {
        return; // No WebGL: keep the flat image.
      }
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
      renderer.outputColorSpace = THREE.SRGBColorSpace;
      renderer.toneMapping = THREE.ACESFilmicToneMapping;
      renderer.toneMappingExposure = 1.05;

      const scene = new THREE.Scene();
      const pmrem = new THREE.PMREMGenerator(renderer);
      const envTex = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
      scene.environment = envTex;

      const camera = new THREE.PerspectiveCamera(30, 1, 1, 200);
      camera.position.set(0, 8, 54);
      camera.lookAt(0, -0.5, 0);

      // Key light for a moving highlight on the acrylic.
      const key = new THREE.DirectionalLight(0xffffff, 0.7);
      key.position.set(-20, 30, 40);
      scene.add(key);
      scene.add(new THREE.AmbientLight(0xffffff, 0.35));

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
      const to = -Math.PI + -A; // ends heading up and back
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
      // Offset both sides of the centre line to give the sheet its thickness.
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
      const bodyGeo = new THREE.ExtrudeGeometry(shape, {
        depth: W,
        bevelEnabled: true,
        bevelThickness: 0.04,
        bevelSize: 0.04,
        bevelSegments: 2,
      });
      // Shape x (behind) -> world -z, extrusion -> world x.
      bodyGeo.rotateY(Math.PI / 2);
      bodyGeo.translate(-W / 2, 0, 0);

      const acrylic = new THREE.MeshPhysicalMaterial({
        color: 0xf2fbff,
        roughness: 0.04,
        metalness: 0,
        clearcoat: 1,
        clearcoatRoughness: 0.02,
        transparent: true,
        opacity: 0.22,
        envMapIntensity: 1.6,
        side: THREE.DoubleSide,
        depthWrite: false,
      });

      const stand = new THREE.Group();
      const body = new THREE.Mesh(bodyGeo, acrylic);
      body.renderOrder = 2;
      stand.add(body);

      // Panel frame: centre of the straight part, and the direction facing the viewer.
      const mid: [number, number] = [p[0] + (dir[0] * L) / 2, p[1] + (dir[1] * L) / 2];
      const front: [number, number] = [-Math.cos(A), Math.sin(A)];
      const at = (off: number) =>
        new THREE.Vector3(0, mid[1] + front[1] * off, -(mid[0] + front[0] * off));

      // The printed insert.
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
      // Unlit so the printed colours stay true; the cover above adds the gloss.
      const insertMat = new THREE.MeshBasicMaterial({
        map: loadTex("navy"),
        toneMapped: false,
      });
      const insert = new THREE.Mesh(new THREE.PlaneGeometry(14.85, 21), insertMat);
      insert.position.copy(at(T / 2 + 0.05));
      insert.rotation.x = -A;
      insert.renderOrder = 1;
      stand.add(insert);

      // Clear front cover that holds the insert.
      const coverGeo = new THREE.BoxGeometry(15.0, 21.2, 0.12);
      // Additive and black: adds only reflections and highlights, no milky haze over the print.
      const coverMat = new THREE.MeshPhysicalMaterial({
        color: 0x000000,
        roughness: 0.05,
        metalness: 0,
        clearcoat: 1,
        clearcoatRoughness: 0.12,
        envMapIntensity: 0.2,
        transparent: true,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      });
      const cover = new THREE.Mesh(coverGeo, coverMat);
      cover.position.copy(at(T / 2 + 0.2));
      cover.rotation.x = -A;
      cover.renderOrder = 3;
      stand.add(cover);

      // Soft contact shadow under the base.
      const sc = document.createElement("canvas");
      sc.width = sc.height = 128;
      const g = sc.getContext("2d")!;
      const grad = g.createRadialGradient(64, 64, 4, 64, 64, 64);
      grad.addColorStop(0, "rgba(15,23,42,0.35)");
      grad.addColorStop(1, "rgba(15,23,42,0)");
      g.fillStyle = grad;
      g.fillRect(0, 0, 128, 128);
      const shadow = new THREE.Mesh(
        new THREE.PlaneGeometry(W * 1.6, B * 2.6),
        new THREE.MeshBasicMaterial({
          map: new THREE.CanvasTexture(sc),
          transparent: true,
          depthWrite: false,
        }),
      );
      shadow.rotation.x = -Math.PI / 2;
      shadow.position.set(0, -0.2, -B / 2 + 1);
      stand.add(shadow);

      // Centre the stand on its middle so it tilts around itself.
      const pivot = new THREE.Group();
      stand.position.set(0, -11.5, 2.5);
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

      const onMove = (e: PointerEvent) => {
        const r = wrap.getBoundingClientRect();
        const nx = Math.max(-1, Math.min(1, ((e.clientX - r.left) / r.width) * 2 - 1));
        const ny = Math.max(-1, Math.min(1, ((e.clientY - r.top) / r.height) * 2 - 1));
        targetYaw = nx * MAX_YAW;
        targetPitch = ny * MAX_PITCH;
        lastMove = performance.now();
      };
      const onLeave = () => {
        targetYaw = REST_YAW;
        targetPitch = REST_PITCH;
        lastMove = -1e9;
      };
      wrap.addEventListener("pointermove", onMove);
      wrap.addEventListener("pointerdown", onMove);
      wrap.addEventListener("pointerleave", onLeave);
      wrap.addEventListener("pointercancel", onLeave);
      wrap.addEventListener("pointerup", (e) => {
        if (e.pointerType !== "mouse") onLeave();
      });

      const resize = () => {
        const { clientWidth: w, clientHeight: h } = wrap;
        if (!w || !h) return;
        renderer.setSize(w, h, false);
        camera.aspect = w / h;
        // Keep the whole stand in frame on narrow screens.
        camera.position.z = w / h < 0.9 ? 54 / Math.max(0.6, w / h / 0.9) : 54;
        camera.updateProjectionMatrix();
      };
      const ro = new ResizeObserver(resize);
      ro.observe(wrap);
      resize();

      let visible = true;
      const io = new IntersectionObserver(([e]) => {
        visible = !!e?.isIntersecting;
      });
      io.observe(wrap);

      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      let raf = 0;
      const t0 = performance.now();
      const tick = (now: number) => {
        raf = requestAnimationFrame(tick);
        if (!visible) return;
        // Gentle idle sway when nobody is interacting.
        const idle = now - lastMove > 2500 && !reduced;
        const swayYaw = idle ? Math.sin((now - t0) / 2200) * 0.12 : 0;
        const swayPitch = idle ? Math.sin((now - t0) / 3100) * 0.03 : 0;
        const k = reduced ? 1 : 0.07;
        yaw += (targetYaw + swayYaw - yaw) * k;
        pitch += (targetPitch + swayPitch - pitch) * k;
        pivot.rotation.set(pitch, yaw, 0);
        renderer.render(scene, camera);
      };
      raf = requestAnimationFrame(tick);
      setReady(true);

      cleanup = () => {
        cancelAnimationFrame(raf);
        ro.disconnect();
        io.disconnect();
        wrap.removeEventListener("pointermove", onMove);
        wrap.removeEventListener("pointerdown", onMove);
        wrap.removeEventListener("pointerleave", onLeave);
        wrap.removeEventListener("pointercancel", onLeave);
        Object.values(textures).forEach((t) => t?.dispose());
        bodyGeo.dispose();
        coverGeo.dispose();
        acrylic.dispose();
        coverMat.dispose();
        insertMat.dispose();
        envTex.dispose();
        pmrem.dispose();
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

  const choose = (v: Version) => {
    setVersion(v);
    setInsertRef.current?.(v);
  };

  return (
    <div className="relative overflow-hidden rounded-[2rem] border border-border bg-[radial-gradient(ellipse_at_top,var(--color-accent),transparent_70%)]">
      <div
        ref={wrapRef}
        className="relative aspect-[5/6] w-full cursor-grab touch-pan-y select-none active:cursor-grabbing sm:aspect-[4/3]"
      >
        {/* Flat image until the 3D stand is ready (and if WebGL is unavailable) */}
        <img
          src={INSERTS[version].src}
          alt={`RevuTAP stand insert, ${INSERTS[version].label.toLowerCase()} version`}
          className={`absolute left-1/2 top-1/2 h-[70%] -translate-x-1/2 -translate-y-1/2 rounded-md shadow-2xl transition-opacity duration-700 ${
            ready ? "opacity-0" : "opacity-100"
          }`}
        />
        <canvas
          ref={canvasRef}
          className={`absolute inset-0 h-full w-full transition-opacity duration-700 ${
            ready ? "opacity-100" : "opacity-0"
          }`}
          aria-label="Interactive 3D model of the RevuTAP acrylic NFC review stand"
          role="img"
        />
      </div>
      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-border/60 px-4 py-3 sm:px-5">
        <p className="text-xs font-medium text-muted-foreground">
          Move your cursor or finger over the stand
        </p>
        <div className="flex gap-1 rounded-full border border-border bg-card/80 p-1 backdrop-blur">
          {(Object.keys(INSERTS) as Version[]).map((v) => (
            <button
              key={v}
              type="button"
              onClick={() => choose(v)}
              aria-pressed={version === v}
              className={`rounded-full px-4 py-1.5 text-sm font-semibold transition-colors ${
                version === v
                  ? "bg-primary text-primary-foreground"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              {INSERTS[v].label}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
