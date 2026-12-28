"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import styles from "./gallery.module.css";

export type GalleryWork = {
  slug: string;
  title: string;
  year: string;
  medium: string;
  size: string;
  sold: boolean;
  available: boolean;
  imageUrl: string;
  alt: string;
  href: string;
  aspect: number;
  widthCm?: number;
  heightCm?: number;
  round?: boolean;
};

export type GalleryLabels = {
  eyebrow: string;
  heading: string;
  caption: string;
  scrollHint: string;
  clickHint: string;
  focusHint: string;
  focusStepBack: string;
  sold: string;
  available: string;
  open: string;
  viewDetails: string;
  allWorks: string;
  listHeading: string;
  listText: string;
  explore3d: string;
  gallery: string;
  list: string;
  works: string;
  about: string;
  search: string;
  searchPlaceholder: string;
  noResults: string;
  fromCollection: string;
  homeHref: string;
  worksHref: string;
  aboutHref: string;
};

type Pose = { th: number; r: number; yaw: number; y: number; pitch: number };
type MeshInfo = { index: number; side: "outer" | "inner"; th: number };

/**
 * Immersive circular gallery room, adapted from the demo site Sergey
 * pointed at (amaranth-xylina-94.tiiny.site): the room is static and
 * only the camera moves. Two cylindrical walls (outer R=18, inner
 * R=12.2, height 6.2), paintings repeated around both rings, camera
 * walks the ring at r=15.6 looking tangentially (yaw -0.30), wheel /
 * drag move the target angle, round buttons snap one slot (10 deg),
 * clicking a painting glides the camera in front of it, clicking it
 * again opens the painting page. Composition follows the original:
 * brand + nav top, huge title bottom-left, hint + view toggle +
 * collection button bottom-right, focus card replaces the title.
 * Adapted to PETIT.SOT: Olga's works, cream canvas, PT Serif / Arimo,
 * green accent, no prices, SOLD marked on the label and focus card.
 */
export default function GalleryWall({
  works,
  labels,
}: {
  works: GalleryWork[];
  labels: GalleryLabels;
}) {
  const router = useRouter();
  const roomRef = useRef<HTMLDivElement>(null);
  const veilRef = useRef<HTMLDivElement>(null);
  const pillRef = useRef<HTMLDivElement>(null);
  const actionsRef = useRef<{
    snap: (dir: number) => void;
    stepBack: () => void;
  } | null>(null);
  const [mode, setMode] = useState<"gallery" | "list">("gallery");
  const [focused, setFocused] = useState<number | null>(null);
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState("");
  const modeRef = useRef(mode);
  modeRef.current = mode;
  const searchRef = useRef(searchOpen);
  searchRef.current = searchOpen;

  useEffect(() => {
    const room = roomRef.current;
    if (!room || works.length === 0) return;
    const roomEl: HTMLDivElement = room;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      setMode("list");
      return;
    }

    const R = 18, RIN = 12.2, H = 6.2, PW = 1.36, PH = (PW * 763) / 567, PY = 1.95;
    const OUTER_SLOTS = Math.max(36, works.length);
    const INNER_SLOTS = Math.max(24, works.length);
    const STEP = (Math.PI * 2) / OUTER_SLOTS;
    const portrait = () => window.innerWidth < window.innerHeight && window.innerWidth < 1100;
    const walkOffset = () => 0.14 + (portrait() ? 0.9 * STEP : 0);
    const walkPose = (th: number): Pose => ({
      th, r: portrait() ? 15.4 : 15.6, yaw: portrait() ? -0.42 : -0.3, y: 1.92, pitch: -0.1,
    });
    const nearestAngle = (a: number, b: number) =>
      a + Math.round((b - a) / (Math.PI * 2)) * Math.PI * 2;
    // Paintings hang at their real relative sizes: one shared scale
    // for every work, 0.038 scene units per centimetre. Rain in the
    // City (40 × 50 cm) is 1.52 × 1.90, Meadow (18 × 24 cm) is
    // 0.68 × 0.91, Angel is a 1.14 diameter circle (30 cm). Slot
    // spacing around both rings is ~3.14, so even the widest work
    // keeps a clear gap to its neighbours, and every centre stays
    // at PY. Works without centimetres fall back to the old box.
    const CM = 0.038;
    const dimensions = (i: number) => {
      const w = works[i];
      if (w.widthCm && w.heightCm) {
        return { pw: w.widthCm * CM, ph: w.heightCm * CM };
      }
      const aspect = w.aspect || 567 / 763;
      return { pw: Math.min(PW, PH * aspect), ph: Math.min(PH, PW / aspect) };
    };

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: false, powerPreference: "high-performance" });
    } catch {
      setMode("list");
      return;
    }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.NoToneMapping;
    room.insertBefore(renderer.domElement, veilRef.current);

    const scene = new THREE.Scene();
    scene.background = new THREE.Color("#f7f6f2");
    scene.fog = new THREE.Fog("#f7f6f2", 10, 46);
    const camera = new THREE.PerspectiveCamera(56, 1, 0.05, 100);

    const disposables: Array<{ dispose: () => void }> = [];
    const track = <T extends { dispose: () => void }>(x: T): T => { disposables.push(x); return x; };

    function canvasTexture(w: number, h: number, draw: (c: CanvasRenderingContext2D, w: number, h: number) => void) {
      const c = document.createElement("canvas");
      c.width = w; c.height = h;
      const ctx = c.getContext("2d");
      if (ctx) draw(ctx, w, h);
      const t = new THREE.CanvasTexture(c);
      t.colorSpace = THREE.SRGBColorSpace;
      return track(t);
    }
    const grad = (stops: Array<[number, string]>) =>
      canvasTexture(4, 256, (ctx, w, h) => {
        const g = ctx.createLinearGradient(0, 0, 0, h);
        stops.forEach(([s, col]) => g.addColorStop(s, col));
        ctx.fillStyle = g; ctx.fillRect(0, 0, w, h);
      });
    const radial = (color: string, mid: number) =>
      canvasTexture(256, 256, (c, w, h) => {
        const g = c.createRadialGradient(w / 2, h / 2, (w * mid) / 2, w / 2, h / 2, w / 2);
        g.addColorStop(0, color); g.addColorStop(1, "rgba(255,255,255,0)");
        c.fillStyle = g; c.fillRect(0, 0, w, h);
      });
    const mat = (o: THREE.MeshBasicMaterialParameters) => track(new THREE.MeshBasicMaterial(o));
    function plane(w: number, h: number, material: THREE.Material, x: number, y: number, z: number, parent: THREE.Object3D) {
      const m = new THREE.Mesh(track(new THREE.PlaneGeometry(w, h)), material);
      m.position.set(x, y, z);
      parent.add(m);
      return m;
    }

    const outer = new THREE.Mesh(
      track(new THREE.CylinderGeometry(R, R, H, 160, 1, true)),
      mat({ map: grad([[0, "#ece7da"], [0.2, "#f7f3ea"], [0.6, "#f7f3ea"], [0.86, "#f1ead9"], [1, "#e4dbc6"]]), side: THREE.BackSide }),
    );
    outer.position.y = H / 2; scene.add(outer);
    const inner = new THREE.Mesh(
      track(new THREE.CylinderGeometry(RIN, RIN, H, 120, 1, true)),
      mat({ map: grad([[0, "#efe9db"], [0.3, "#fbf8f1"], [0.8, "#f6f0e2"], [1, "#e9dec9"]]), side: THREE.FrontSide }),
    );
    inner.position.y = H / 2; scene.add(inner);
    const floorTex = canvasTexture(1024, 1024, (c, w, h) => {
      const g = c.createRadialGradient(512, 512, (512 * RIN) / R, 512, 512, 512);
      g.addColorStop(0, "#e2d3b4"); g.addColorStop(0.55, "#eadfc6"); g.addColorStop(1, "#e6d7ba");
      c.fillStyle = g; c.fillRect(0, 0, w, h);
      void w; void h;
    });
    const floor = new THREE.Mesh(track(new THREE.CircleGeometry(R, 160)), mat({ map: floorTex }));
    floor.rotation.x = -Math.PI / 2; scene.add(floor);
    const ceiling = new THREE.Mesh(track(new THREE.CircleGeometry(R, 160)), mat({ color: "#f4efe2", side: THREE.BackSide }));
    ceiling.rotation.x = -Math.PI / 2; ceiling.position.y = H; scene.add(ceiling);

    const halo = mat({ map: radial("rgba(255,255,255,.92)", 0.35), transparent: true, depthWrite: false });
    const shadow = mat({ map: radial("rgba(90,80,55,.25)", 0.25), transparent: true, depthWrite: false });
    const frameMat = mat({ color: "#8a7a5c" });
    const printMats = works.map((w) =>
      mat({ color: "#d8cdb4", transparent: !!w.round }),
    );

    function labelTexture(i: number) {
      const p = works[i];
      return canvasTexture(640, 260, (c) => {
        c.fillStyle = "#24271f";
        c.font = "500 54px Georgia, serif";
        c.fillText(p.title, 22, 72, 600);
        c.font = "italic 400 46px Georgia, serif";
        c.fillText("Olga Trikhleb", 22, 138, 600);
        c.globalAlpha = 0.65;
        c.font = "400 27px Arial, sans-serif";
        c.fillText(`${p.year} · ${p.size}${p.sold ? ` · ${labels.sold.toUpperCase()}` : ""}`, 22, 202, 600);
      });
    }
    const labelMats = works.map((_, i) => mat({ map: labelTexture(i), transparent: true, depthWrite: false }));

    type PrintMesh = THREE.Mesh<
      THREE.PlaneGeometry | THREE.CircleGeometry,
      THREE.MeshBasicMaterial
    >;
    const meshes: PrintMesh[] = [];
    function addPrint(th: number, i: number, side: "outer" | "inner") {
      const { pw, ph } = dimensions(i);
      const group = new THREE.Group();
      const r = side === "outer" ? 17.98 : 12.22;
      group.position.set(r * Math.cos(th), 0, r * Math.sin(th));
      const t = side === "outer" ? 0 : r * 2;
      group.lookAt(t * Math.cos(th), 0, t * Math.sin(th));
      scene.add(group);
      plane(2.1 * pw, 1.75 * ph, halo, 0, PY + 0.05, 0.005, group);
      plane(1.25 * pw, 1.18 * ph, shadow, 0.05, PY - 0.06, 0.01, group);
      let p: PrintMesh;
      if (works[i].round) {
        // Round canvas: a shallow disc for the frame/edge and a
        // circle for the painting itself, diameter from centimetres.
        const radius = Math.max(pw, ph) / 2;
        const frame = new THREE.Mesh(
          track(new THREE.CylinderGeometry(radius + 0.035, radius + 0.035, 0.06, 72)),
          frameMat,
        );
        frame.rotation.x = Math.PI / 2;
        frame.position.set(0, PY, 0.045);
        group.add(frame);
        p = new THREE.Mesh(track(new THREE.CircleGeometry(radius, 72)), printMats[i]);
        p.position.set(0, PY, 0.077);
        group.add(p);
      } else {
        const frame = new THREE.Mesh(track(new THREE.BoxGeometry(pw + 0.07, ph + 0.07, 0.06)), frameMat);
        frame.position.set(0, PY, 0.045);
        group.add(frame);
        p = plane(pw, ph, printMats[i], 0, PY, 0.077, group) as PrintMesh;
      }
      p.userData = { index: i, side, th } satisfies MeshInfo;
      meshes.push(p);
      plane(0.92, (0.92 * 260) / 640, labelMats[i], -pw / 2 + 0.46, PY - ph / 2 - 0.42, 0.022, group);
    }
    for (let s = 0; s < OUTER_SLOTS; s++) addPrint(s * STEP, s % works.length, "outer");
    for (let k = 0; k < INNER_SLOTS; k++)
      addPrint(((k + 0.5) * Math.PI * 2) / INNER_SLOTS, (k + 4) % works.length, "inner");

    let pose: Pose = walkPose(walkOffset() + 0.16);
    pose.r -= 0.35;
    let target = walkOffset();
    let glide: { a: Pose; b: Pose; start: number; ms: number } | null = null;
    let focusMesh: (typeof meshes)[number] | null = null;

    function applyPose() {
      const { th, r, yaw, y, pitch } = pose;
      camera.position.set(r * Math.cos(th), y, r * Math.sin(th));
      const tx = Math.sin(th), tz = -Math.cos(th), nx = Math.cos(th), nz = Math.sin(th);
      camera.lookAt(
        camera.position.x + Math.cos(yaw) * tx + Math.sin(yaw) * nx,
        y + pitch,
        camera.position.z + Math.cos(yaw) * tz + Math.sin(yaw) * nz,
      );
      camera.updateMatrixWorld(true);
    }
    function startGlide(next: Pose, ms = 950) {
      glide = { a: { ...pose }, b: next, start: performance.now(), ms };
    }
    function resize() {
      renderer.setSize(window.innerWidth, window.innerHeight, false);
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.fov = portrait() ? 70 : 56;
      camera.updateProjectionMatrix();
      applyPose();
    }
    resize();
    window.addEventListener("resize", resize);

    let introDone = false;
    function reveal() {
      if (introDone) return;
      introDone = true;
      roomEl.classList.add(styles.ready);
      startGlide(walkPose(target), 1400);
    }
    // Angel's photo is a portrait PNG with the round canvas on a
    // transparent background, so mapping the whole frame onto the
    // circle would stretch it and crop the wings. Sample exactly
    // the opaque circle's bounding box instead: find it from the
    // alpha channel and point the texture repeat/offset at it.
    function fitRoundTexture(tex: THREE.Texture) {
      try {
        const img = tex.image as HTMLImageElement;
        const W = img.naturalWidth, H = img.naturalHeight;
        if (!W || !H) return;
        const sw = 256, sh = Math.max(1, Math.round((256 * H) / W));
        const c = document.createElement("canvas");
        c.width = sw; c.height = sh;
        const ctx = c.getContext("2d", { willReadFrequently: true });
        if (!ctx) return;
        ctx.drawImage(img, 0, 0, sw, sh);
        const data = ctx.getImageData(0, 0, sw, sh).data;
        let minX = sw, maxX = -1, minY = sh, maxY = -1;
        for (let y = 0; y < sh; y++) {
          for (let x = 0; x < sw; x++) {
            if (data[(y * sw + x) * 4 + 3] > 10) {
              if (x < minX) minX = x;
              if (x > maxX) maxX = x;
              if (y < minY) minY = y;
              if (y > maxY) maxY = y;
            }
          }
        }
        if (maxX < 0) return;
        tex.repeat.set((maxX - minX + 1) / sw, (maxY - minY + 1) / sh);
        tex.offset.set(minX / sw, 1 - (maxY + 1) / sh);
      } catch {
        // Cross-origin canvas readback unavailable: keep the full
        // frame rather than breaking the room.
      }
    }
    const loader = new THREE.TextureLoader();
    loader.setCrossOrigin("anonymous");
    Promise.allSettled(
      works.map(async (p, i) => {
        const tex = await loader.loadAsync(p.imageUrl);
        track(tex);
        tex.colorSpace = THREE.SRGBColorSpace;
        tex.anisotropy = renderer.capabilities.getMaxAnisotropy();
        if (p.round) fitRoundTexture(tex);
        printMats[i].map = tex;
        printMats[i].color.set("#ffffff");
        printMats[i].needsUpdate = true;
      }),
    ).then(() => reveal());
    const revealTimer = window.setTimeout(reveal, 2300);

    let raf = 0;
    let last = performance.now();
    function tick(now: number) {
      raf = requestAnimationFrame(tick);
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      if (modeRef.current !== "gallery") return;
      if (glide) {
        const t = Math.min(1, (now - glide.start) / glide.ms);
        const { a, b } = glide;
        (Object.keys(b) as Array<keyof Pose>).forEach((key) => {
          const power = key === "th" ? 4 : key === "yaw" ? 2 : 3;
          const e = 1 - Math.pow(1 - t, power);
          pose[key] = a[key] + (b[key] - a[key]) * e;
        });
        if (t >= 1) glide = null;
      } else if (!focusMesh) {
        pose.th += (target - pose.th) * (1 - Math.exp(-dt / 0.36));
      }
      applyPose();
      renderer.render(scene, camera);
    }
    raf = requestAnimationFrame(tick);

    function focus(mesh: (typeof meshes)[number]) {
      focusMesh = mesh;
      const info = mesh.userData as MeshInfo;
      setFocused(info.index);
      const isOuter = info.side === "outer";
      // Focus distance follows the painting's real size, so a small
      // 18 × 24 work can actually be looked at, while the largest
      // keeps the original framing distance.
      const { pw, ph } = dimensions(info.index);
      const base = portrait() ? 5.2 : 4.26;
      const d = Math.min(base, Math.max(2.1, (base / 1.83) * Math.max(pw, ph)));
      startGlide({
        th: nearestAngle(info.th, pose.th),
        r: isOuter ? R - d : RIN + d,
        yaw: isOuter ? Math.PI / 2 : -Math.PI / 2,
        y: PY - (portrait() ? 1.05 : 0.35),
        pitch: portrait() ? 0.1 : 0,
      });
    }
    function hidePill() {
      if (pillRef.current) pillRef.current.style.opacity = "0";
    }
    function stepBack() {
      if (!focusMesh) return;
      target = pose.th + walkOffset();
      focusMesh = null;
      setFocused(null);
      hidePill();
      startGlide(walkPose(target));
    }
    function walkInterrupt() {
      if (glide) { pose = walkPose(pose.th); glide = null; }
    }
    function snap(dir: number) {
      if (modeRef.current !== "gallery") return;
      if (focusMesh) { stepBack(); return; }
      walkInterrupt();
      target = (Math.round((target - walkOffset()) / STEP) - dir) * STEP + walkOffset();
    }
    actionsRef.current = { snap, stepBack };

    const raycaster = new THREE.Raycaster();
    const pointer = new THREE.Vector2();
    function hit(x: number, y: number) {
      pointer.set((x / window.innerWidth) * 2 - 1, -(y / window.innerHeight) * 2 + 1);
      raycaster.setFromCamera(pointer, camera);
      return (raycaster.intersectObjects(meshes, false)[0]?.object as (typeof meshes)[number]) || null;
    }

    let drag: { x: number; y: number; start: number; active: boolean } | null = null;
    const onPointerDown = (e: PointerEvent) => {
      if (modeRef.current !== "gallery" || e.target !== renderer.domElement) return;
      drag = { x: e.clientX, y: e.clientY, start: target, active: false };
      room.setPointerCapture(e.pointerId);
    };
    const onPointerMove = (e: PointerEvent) => {
      if (modeRef.current !== "gallery") return;
      if (drag) {
        const dx = e.clientX - drag.x, dy = e.clientY - drag.y;
        if (Math.hypot(dx, dy) > 6) {
          if (!drag.active && focusMesh) { stepBack(); drag.start = target; }
          drag.active = true;
          walkInterrupt();
          room.classList.add(styles.dragging);
          target = drag.start + (Math.abs(dx) > Math.abs(dy) ? dx : dy) * (portrait() ? 0.0042 : 0.0022);
          hidePill();
          return;
        }
      }
      const h = hit(e.clientX, e.clientY);
      room.style.cursor = h ? "pointer" : "grab";
      if (h && h === focusMesh && pillRef.current) {
        pillRef.current.style.left = `${e.clientX}px`;
        pillRef.current.style.top = `${e.clientY}px`;
        pillRef.current.style.opacity = "1";
      } else hidePill();
    };
    const onPointerUp = (e: PointerEvent) => {
      if (!drag) return;
      const moved = drag.active;
      drag = null;
      room.classList.remove(styles.dragging);
      if (moved) return;
      const h = hit(e.clientX, e.clientY);
      if (h) {
        if (h === focusMesh) router.push(works[(h.userData as MeshInfo).index].href);
        else focus(h);
      } else if (focusMesh) stepBack();
    };
    const onPointerCancel = () => { drag = null; room.classList.remove(styles.dragging); };
    const onWheel = (e: WheelEvent) => {
      if (modeRef.current !== "gallery" || searchRef.current) return;
      e.preventDefault();
      if (focusMesh) { stepBack(); return; }
      walkInterrupt();
      target -= e.deltaY * (e.deltaMode === 1 ? 33 : 1) * 0.0016;
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        if (searchRef.current) setSearchOpen(false);
        else if (modeRef.current !== "gallery") setMode("gallery");
        else stepBack();
        return;
      }
      if (modeRef.current === "gallery" && !searchRef.current &&
          ["ArrowRight", "ArrowDown", "ArrowLeft", "ArrowUp"].includes(e.key)) {
        e.preventDefault();
        snap(e.key === "ArrowRight" || e.key === "ArrowDown" ? 1 : -1);
      }
    };
    room.addEventListener("pointerdown", onPointerDown);
    room.addEventListener("pointermove", onPointerMove);
    room.addEventListener("pointerup", onPointerUp);
    room.addEventListener("pointercancel", onPointerCancel);
    room.addEventListener("pointerleave", hidePill);
    room.addEventListener("wheel", onWheel, { passive: false });
    window.addEventListener("keydown", onKey);

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      cancelAnimationFrame(raf);
      window.clearTimeout(revealTimer);
      window.removeEventListener("resize", resize);
      window.removeEventListener("keydown", onKey);
      room.removeEventListener("pointerdown", onPointerDown);
      room.removeEventListener("pointermove", onPointerMove);
      room.removeEventListener("pointerup", onPointerUp);
      room.removeEventListener("pointercancel", onPointerCancel);
      room.removeEventListener("pointerleave", hidePill);
      room.removeEventListener("wheel", onWheel);
      document.body.style.overflow = prevOverflow;
      disposables.forEach((d) => d.dispose());
      renderer.dispose();
      renderer.domElement.remove();
      actionsRef.current = null;
    };
    // Scene is built once from the server-provided works; labels are
    // baked into wall labels at build time.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const focusedWork = focused !== null ? works[focused] : null;
  const results = works.filter((w) => w.title.toLowerCase().includes(query.trim().toLowerCase()));

  return (
    <div className={styles.shell}>
      <div ref={roomRef} className={styles.room} aria-label={labels.heading}>
        <div ref={veilRef} className={styles.veil} />
      </div>

      <header className={styles.top}>
        <Link href={labels.homeHref} className={styles.brand}>
          Olga Trikhleb<small>PETIT.SOT STUDIO</small>
        </Link>
        <nav className={styles.navlinks} aria-label="Gallery">
          <button type="button" className={mode === "gallery" ? styles.active : undefined} onClick={() => setMode("gallery")}>
            {labels.gallery}
          </button>
          <Link href={labels.worksHref}>{labels.works}</Link>
          <Link href={labels.aboutHref}>{labels.about}</Link>
        </nav>
        <div className={styles.topright}>
          <button type="button" className={styles.searchbutton} onClick={() => setSearchOpen(true)} aria-label={labels.search}>
            <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="10.5" cy="10.5" r="6.5" /><path d="m16 16 4 4" /></svg>
            <span>{labels.search}</span>
          </button>
        </div>
      </header>

      {mode === "gallery" && (
        <div className={styles.controls}>
          <div className={styles.walkButtons}>
            <button type="button" className={styles.round} aria-label="Previous" onClick={() => actionsRef.current?.snap(-1)}>
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m14 5-7 7 7 7M7 12h13" /></svg>
            </button>
            <button type="button" className={styles.round} aria-label="Next" onClick={() => actionsRef.current?.snap(1)}>
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m10 5 7 7-7 7M17 12H4" /></svg>
            </button>
          </div>

          <div className={styles.hint} aria-hidden="true">
            {focusedWork ? (<>{labels.focusHint}<br />{labels.focusStepBack}</>) : (<>{labels.scrollHint}<br />{labels.clickHint}</>)}
          </div>

          <div className={styles.viewToggle} aria-label="Explore mode">
            <button type="button" className={styles.active} onClick={() => setMode("gallery")}>{labels.gallery}</button>
            <button type="button" onClick={() => setMode("list")}>{labels.list}</button>
          </div>

          {!focusedWork && (
            <div className={styles.intro}>
              <div className={styles.eyebrow}>{labels.eyebrow}</div>
              <h1>{labels.heading}</h1>
              <div className={styles.caption}>{labels.caption}</div>
            </div>
          )}

          {focusedWork && (
            <div className={styles.focuscard}>
              <div className={styles.eyebrow}>{labels.fromCollection}</div>
              <h2>{focusedWork.title}</h2>
              <p>{focusedWork.year} · {focusedWork.medium} · {focusedWork.size}</p>
              <p className={focusedWork.sold ? styles.soldLine : styles.availableLine}>
                {focusedWork.sold ? labels.sold : labels.available}
              </p>
              <Link href={focusedWork.href}>{labels.viewDetails}</Link>
            </div>
          )}

          <Link href={labels.worksHref} className={styles.collectionbtn}>{labels.allWorks}</Link>
        </div>
      )}

      <div ref={pillRef} className={styles.hoverpill} aria-hidden="true">{labels.open}</div>

      {mode === "list" && (
        <section className={styles.screen} aria-label={labels.listHeading}>
          <div className={styles.sectionhead}>
            <div>
              <div className={styles.eyebrow}>{labels.eyebrow}</div>
              <h1>{labels.listHeading}</h1>
              <p>{labels.listText}</p>
            </div>
            <button type="button" className={styles.textlink} onClick={() => setMode("gallery")}>
              {labels.explore3d}
            </button>
          </div>
          <div className={styles.listgrid}>
            {works.map((w) => (
              <Link key={w.slug} href={w.href} className={styles.artCard}>
                <span className={styles.art} style={{ aspectRatio: String(w.aspect) }}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={w.imageUrl} alt={w.alt} loading="lazy" />
                  {w.sold && <span className={styles.soldBadge}>{labels.sold}</span>}
                </span>
                <span className={styles.cardMeta}>
                  <span>
                    <strong>{w.title}</strong>
                    <small>{w.medium} · {w.size}</small>
                  </span>
                  <span>{w.year}</span>
                </span>
              </Link>
            ))}
          </div>
        </section>
      )}

      {searchOpen && (
        <div className={styles.modal} role="dialog" aria-modal="true" aria-label={labels.search} onClick={() => setSearchOpen(false)}>
          <div className={styles.modalbody} onClick={(e) => e.stopPropagation()}>
            <div className={styles.modalhead}>
              <h2>{labels.search}</h2>
              <button type="button" className={styles.close} aria-label="Close" onClick={() => setSearchOpen(false)}>×</button>
            </div>
            <input
              type="search"
              autoFocus
              placeholder={labels.searchPlaceholder}
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
            <div className={styles.results}>
              {results.length === 0 && <p>{labels.noResults}</p>}
              {results.map((w) => (
                <Link key={w.slug} href={w.href} className={styles.result}>
                  <span className={styles.resultArt}>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={w.imageUrl} alt="" loading="lazy" />
                  </span>
                  <span>{w.title}</span>
                  <small>{w.sold ? labels.sold : w.year}</small>
                </Link>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
