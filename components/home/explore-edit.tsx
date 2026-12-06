"use client";

import Link from "next/link";
import { Caveat, Inter_Tight } from "next/font/google";
import { useEffect, useRef } from "react";
import styles from "./explore-edit.module.css";

const interTight = Inter_Tight({ subsets: ["latin"], weight: ["700"], display: "swap" });
const caveat = Caveat({ subsets: ["latin"], weight: ["600"], display: "swap" });

/** One video for all ten cards: a 5×2 grid of 384×540 tiles in a 1280×720 clip. */
const VIDEO_SRC = "https://d2ol7oe51mr4n9.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/04fd3d5f-99d7-476e-98a4-46c08518ffb3.mp4";
const POSTER_SRC = "https://d2ol7oe51mr4n9.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/b7ebb74a-8c8a-4f7e-8f80-55e2d74ecd05.webp";
const TILE_RATIO = 384 / 540; // 0.7111
const CARDS = 10;
const PITCH = 196; // frame units between card centres before the outward push
const LOOP = CARDS * PITCH;
const SPEED = 50; // frame units per second, right → left
const DECAY = 0.05; // momentum keeps 5% per second (decays ~95%/s)

type Geometry = { u: number; cx: number; cy: number; offsetY: number };

/** Rounded quad as an SVG path (for clip-path), corners rounded with radius r. */
function roundedQuad(pts: [number, number][], r: number) {
  const n = pts.length;
  let d = "";
  for (let i = 0; i < n; i++) {
    const [x0, y0] = pts[(i - 1 + n) % n];
    const [x1, y1] = pts[i];
    const [x2, y2] = pts[(i + 1) % n];
    const l1 = Math.hypot(x1 - x0, y1 - y0);
    const l2 = Math.hypot(x2 - x1, y2 - y1);
    const a = Math.min(r, l1 / 2);
    const b = Math.min(r, l2 / 2);
    const sx = x1 + ((x0 - x1) / l1) * a;
    const sy = y1 + ((y0 - y1) / l1) * a;
    const ex = x1 + ((x2 - x1) / l2) * b;
    const ey = y1 + ((y2 - y1) / l2) * b;
    d += `${i === 0 ? "M" : "L"}${sx.toFixed(2)},${sy.toFixed(2)} Q${x1.toFixed(2)},${y1.toFixed(2)} ${ex.toFixed(2)},${ey.toFixed(2)} `;
  }
  return d + "Z";
}

/** Card shape for an unpushed offset t (frame units) from the centre, like the inside of a cylinder. */
export function cardShape(t: number) {
  const x = 720 + t * (1 + 0.083 * (t / 706) ** 2);
  const d = Math.abs(x - 720) / 706;
  const w = 170 + 48 * d * d;
  const xl = x - w / 2;
  const xr = x + w / 2;
  const edgeH = (ex: number) => 280 + 92 * (Math.abs(ex - 720) / 706) ** 2.6;
  const hl = edgeH(xl);
  const hr = edgeH(xr);
  const cy = 687 - 12 * d * d;
  return { x, d, w, xl, xr, hl, hr, cy };
}

export default function ExploreEdit() {
  const sectionRef = useRef<HTMLElement>(null);
  const bandRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);
  const videoRefs = useRef<(HTMLVideoElement | null)[]>([]);
  const posterRefs = useRef<(HTMLDivElement | null)[]>([]);
  const playRefs = useRef<(HTMLSpanElement | null)[]>([]);

  // ── Carousel: time-based scroll, drag with momentum, per-frame curved geometry ──
  useEffect(() => {
    const band = bandRef.current;
    const section = sectionRef.current;
    if (!band || !section) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const phone = window.matchMedia("(max-width: 820px)");

    let geo: Geometry = { u: 1, cx: 0, cy: 0, offsetY: 0 };
    const measure = () => {
      const rect = band.getBoundingClientRect();
      if (phone.matches) {
        // 640-unit scale across the screen, centred in the 250px band.
        const u = rect.width / 640;
        geo = { u, cx: rect.width / 2, cy: rect.height / 2, offsetY: 0 };
      } else {
        const u = Math.min(window.innerWidth / 1440, window.innerHeight / 1080);
        geo = { u, cx: rect.width / 2, cy: 0, offsetY: 0 };
      }
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(band);
    phone.addEventListener("change", measure);

    // Long-running Web Animations clock so the scroll is time-based.
    const clock = document.documentElement.animate([{ opacity: 1 }, { opacity: 1 }], { duration: 1e9 });
    let last = Number(clock.currentTime ?? 0);
    let scroll = 0;
    let velocity = 0; // frame units / s from flings
    let dragging = false;
    let dragX = 0;
    let samples: { t: number; x: number }[] = [];
    let visible = true;
    let raf = 0;

    const render = () => {
      const { u, cx, cy } = geo;
      const isPhone = phone.matches;
      for (let i = 0; i < CARDS; i++) {
        const card = cardRefs.current[i];
        if (!card) continue;
        let t = i * PITCH - scroll;
        t = ((((t + LOOP / 2) % LOOP) + LOOP) % LOOP) - LOOP / 2;
        const s = cardShape(t);
        const top = Math.min(s.cy - s.hl / 2, s.cy - s.hr / 2);
        const boxH = Math.max(s.hl, s.hr);
        // Desktop: frame coords centred on the band; phone: centred vertically in the band.
        const left = cx + (s.xl - 720) * u;
        const topPx = isPhone ? cy + (top - 687) * u : top * u;
        const w = s.w * u;
        const h = boxH * u;
        const yl = (s.cy - s.hl / 2 - top) * u;
        const yr = (s.cy - s.hr / 2 - top) * u;
        const path = roundedQuad(
          [
            [0, yl],
            [w, yr],
            [w, yr + s.hr * u],
            [0, yl + s.hl * u],
          ],
          15 * u,
        );
        card.style.width = `${w}px`;
        card.style.height = `${h}px`;
        card.style.transform = `translate3d(${left}px, ${topPx}px, 0)`;
        card.style.clipPath = `path("${path}")`;

        // Cover-fit this card's tile from the 5×2 grid.
        const tileH = Math.max(h, w / TILE_RATIO);
        const tileW = tileH * TILE_RATIO;
        const col = i % 5;
        const row = Math.floor(i / 5);
        const mx = (w - tileW) / 2 - col * tileW;
        const my = (h - tileH) / 2 - row * tileH;
        for (const el of [videoRefs.current[i], posterRefs.current[i]]) {
          if (!el) continue;
          el.style.width = `${tileW * 5}px`;
          el.style.height = `${tileH * 2}px`;
          el.style.transform = `translate3d(${mx}px, ${my}px, 0)`;
        }
        const play = playRefs.current[i];
        if (play) play.style.transform = `translate(${12 * u + 4}px, ${yl + s.hl * u - 34 - (14 * u + 4)}px)`;
      }
    };

    const tick = () => {
      const now = Number(clock.currentTime ?? 0);
      const dt = Math.min(0.1, Math.max(0, (now - last) / 1000));
      last = now;
      if (!dragging) {
        if (!reduce) scroll += SPEED * dt;
        scroll += velocity * dt;
        velocity *= Math.pow(DECAY, dt);
        if (Math.abs(velocity) < 0.5) velocity = 0;
      }
      if (visible) render();
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    render();

    // Only animate while the section is on screen.
    const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting), { rootMargin: "200px" });
    io.observe(section);

    const onDown = (e: PointerEvent) => {
      dragging = true;
      velocity = 0;
      dragX = e.clientX;
      samples = [{ t: performance.now(), x: e.clientX }];
      band.classList.add(styles.dragging);
      try {
        band.setPointerCapture(e.pointerId);
      } catch {
        /* pointer already gone; dragging still works while it stays over the row */
      }
    };
    const onMove = (e: PointerEvent) => {
      if (!dragging) return;
      const dx = e.clientX - dragX;
      dragX = e.clientX;
      scroll -= dx / geo.u; // follows the pointer 1:1
      const now = performance.now();
      samples.push({ t: now, x: e.clientX });
      samples = samples.filter((p) => now - p.t < 100);
    };
    const onUp = (e: PointerEvent) => {
      if (!dragging) return;
      dragging = false;
      band.classList.remove(styles.dragging);
      if (band.hasPointerCapture(e.pointerId)) band.releasePointerCapture(e.pointerId);
      const first = samples[0];
      const lastS = samples[samples.length - 1];
      if (first && lastS && lastS.t - first.t > 0) {
        const pxPerSec = ((lastS.x - first.x) / (lastS.t - first.t)) * 1000;
        velocity = -pxPerSec / geo.u;
      }
      samples = [];
    };
    band.addEventListener("pointerdown", onDown);
    band.addEventListener("pointermove", onMove);
    band.addEventListener("pointerup", onUp);
    band.addEventListener("pointercancel", onUp);

    return () => {
      cancelAnimationFrame(raf);
      clock.cancel();
      ro.disconnect();
      io.disconnect();
      phone.removeEventListener("change", measure);
      band.removeEventListener("pointerdown", onDown);
      band.removeEventListener("pointermove", onMove);
      band.removeEventListener("pointerup", onUp);
      band.removeEventListener("pointercancel", onUp);
    };
  }, []);

  // ── Video: one source for all ten cards, kept on the same timestamp, faded in when ready ──
  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const videos = videoRefs.current.filter(Boolean) as HTMLVideoElement[];
    if (reduce || !videos.length) return;
    const section = sectionRef.current!;
    const master = videos[0];
    let started = false;

    const markReady = (v: HTMLVideoElement) => () => v.classList.add(styles.ready);
    const handlers = videos.map((v) => {
      const h = markReady(v);
      v.addEventListener("loadeddata", h, { once: true });
      return h;
    });

    const start = () => {
      if (started) return;
      started = true;
      videos.forEach((v) => {
        v.src = VIDEO_SRC;
        v.load();
        v.play().catch(() => undefined);
      });
    };

    // Load the clip only when the section approaches the viewport; pause when off screen.
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          start();
          videos.forEach((v) => v.play().catch(() => undefined));
        } else if (started) {
          videos.forEach((v) => v.pause());
        }
      },
      { rootMargin: "300px" },
    );
    io.observe(section);

    const sync = window.setInterval(() => {
      if (!started || master.paused) return;
      for (const v of videos) {
        if (v !== master && Math.abs(v.currentTime - master.currentTime) > 0.08) v.currentTime = master.currentTime;
      }
    }, 500);

    return () => {
      io.disconnect();
      window.clearInterval(sync);
      videos.forEach((v, i) => v.removeEventListener("loadeddata", handlers[i]));
    };
  }, []);

  // ── Entrance: a one-time Web Animations sequence when the section first comes into view ──
  useEffect(() => {
    const section = sectionRef.current;
    if (!section || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const q = (sel: string) => [...section.querySelectorAll<HTMLElement | SVGElement>(sel)];
    const hide = q("[data-enter]");
    hide.forEach((el) => ((el as HTMLElement).style.opacity = "0"));
    const strokes = q("[data-draw]") as SVGPathElement[];
    strokes.forEach((p) => {
      const len = p.getTotalLength();
      p.style.strokeDasharray = `${len}`;
      p.style.strokeDashoffset = `${len}`;
    });

    const play = () => {
      const ease = "cubic-bezier(0.22, 1, 0.36, 1)";
      const at = (sel: string, keyframes: Keyframe[], delay: number, duration = 900) =>
        q(sel).forEach((el, i) => el.animate(keyframes, { duration, delay: delay + i * 120, easing: ease, fill: "forwards" }));
      at('[data-enter="badge"]', [{ opacity: 0, scale: 0.6 }, { opacity: 1, scale: 1.06, offset: 0.7 }, { opacity: 1, scale: 1 }], 0, 700);
      at('[data-enter="line"]', [{ opacity: 0, transform: "translateY(40%)", filter: "blur(12px)" }, { opacity: 1, transform: "none", filter: "blur(0)" }], 150, 1000);
      at('[data-enter="sub"]', [{ opacity: 0, transform: "translateY(16px)" }, { opacity: 1, transform: "none" }], 550);
      at('[data-enter="row"]', [{ opacity: 0, transform: "translateY(60px)" }, { opacity: 1, transform: "none" }], 700, 1200);
      at('[data-enter="cta"]', [{ opacity: 0, scale: 0.7 }, { opacity: 1, scale: 1 }], 1000, 700);
      strokes.forEach((p, i) => p.animate([{ strokeDashoffset: p.style.strokeDashoffset }, { strokeDashoffset: "0" }], { duration: 1100, delay: 1200 + i * 160, easing: "ease-in-out", fill: "forwards" }));
      at('[data-enter="note"]', [{ opacity: 0 }, { opacity: 1 }], 1300, 800);
    };

    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          play();
          io.disconnect();
        }
      },
      { threshold: 0.25 },
    );
    io.observe(section);
    return () => io.disconnect();
  }, []);

  return (
    <section ref={sectionRef} className={styles.section} aria-labelledby="explore-edit-heading">
      <div className={styles.frame}>
        <span className={styles.badge} data-enter="badge">
          Explore the Edit
        </span>
        <h2 id="explore-edit-heading" className={`${styles.headline} ${interTight.className}`}>
          <span className={styles.line1} data-enter="line">
            Curated Collections
          </span>
          <span className={styles.line2} data-enter="line">
            in Motion
          </span>
        </h2>
        <p className={styles.subline} data-enter="sub">
          <span>Discover our edit in short, snappy clips —</span>
          <span>thoughtfully chosen pieces for women and little ones,</span>
          <span>picked to fit beautifully into your everyday.</span>
        </p>

        {/* Hand-drawn notes (desktop frame coordinates) */}
        <svg className={`${styles.notes} ${styles.notesDesktop}`} viewBox="0 0 1440 1080" preserveAspectRatio="none" aria-hidden>
          {/* "//" doodle at (263, 377) */}
          <path className={styles.stroke} data-draw d="M263 412 L281 377" />
          <path className={styles.stroke} data-draw d="M279 414 L297 379" />
          {/* "Watch the edit move" arrow: starts below the note and curls down to the cards */}
          <path className={styles.stroke} data-draw d="M1238 400 C 1232 450, 1200 470, 1190 505 C 1182 532, 1196 548, 1176 566" />
          <path className={styles.stroke} data-draw d="M1162 552 L1176 568 L1190 552" />
          {/* "Tap to shop" arrow pointing to the button */}
          <path className={styles.stroke} data-draw d="M606 950 C 612 936, 620 928, 634 924" />
          <path className={styles.stroke} data-draw d="M624 916 L635 924 L624 932" />
        </svg>
        <span className={`${styles.note} ${styles.noteSeen} ${caveat.className}`} data-enter="note" aria-hidden>
          Watch the
          <br />
          edit move
        </span>

        <div ref={bandRef} className={`${styles.band} ${styles.row}`} data-enter="row" aria-label="Short clips from the EXEPRA edit. Drag to browse." role="region">
          {Array.from({ length: CARDS }, (_, i) => (
            <div key={i} ref={(el) => void (cardRefs.current[i] = el)} className={styles.card} aria-hidden>
              <div
                ref={(el) => void (posterRefs.current[i] = el)}
                className={`${styles.media} ${styles.poster}`}
                style={{ backgroundImage: `url(${POSTER_SRC})` }}
              />
              <video
                ref={(el) => void (videoRefs.current[i] = el)}
                className={`${styles.media} ${styles.video}`}
                muted
                loop
                playsInline
                preload="none"
                disablePictureInPicture
                tabIndex={-1}
              />
              <span ref={(el) => void (playRefs.current[i] = el)} className={styles.play} />
            </div>
          ))}
        </div>

        <div className={styles.ctaRing} data-enter="cta">
          <Link href="/shop" className={styles.cta}>
            Shop the Edit
          </Link>
        </div>
        <span className={`${styles.note} ${styles.noteShop} ${caveat.className}`} data-enter="note">
          Tap to shop
        </span>
      </div>
    </section>
  );
}
