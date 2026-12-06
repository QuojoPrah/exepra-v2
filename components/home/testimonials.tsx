"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, BadgeCheck, ChevronLeft, ChevronRight, Quote, Star } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import { useCallback, useEffect, useRef, useState } from "react";
import { Stars } from "@/components/ui/stars";
import { Reveal, RevealText } from "@/components/motion/reveal";
import { Tilt } from "@/components/motion/interactive";
import { FALLBACK_IMAGE } from "@/lib/site";
import { cn, formatDate } from "@/lib/utils";

export type TestimonialReview = {
  id: string;
  rating: number;
  title: string | null;
  body: string;
  displayName: string;
  isVerifiedPurchase: boolean;
  createdAt: Date | string;
  product: { name: string; slug: string; images: { url: string }[] };
};

const RING_MIN = 4; // below this a ring looks empty, so the cards sit in a row instead
const AUTO_SPEED = -7; // degrees per second
const DECAY = 0.04; // fling momentum keeps 4% per second

function ReviewCard({ r, active = true }: { r: TestimonialReview; active?: boolean }) {
  const image = r.product.images[0]?.url ?? FALLBACK_IMAGE;
  return (
    <article className="flex h-full flex-col rounded-[1.5rem] border border-line bg-white p-7 shadow-[0_30px_60px_-30px_rgb(31_29_27/0.35)] sm:p-8">
      <div className="flex items-center justify-between">
        <Stars rating={r.rating} size={16} />
        <Quote className="h-8 w-8 text-bronze/40" aria-hidden />
      </div>
      {r.title && <p className="mt-5 font-display text-lg font-semibold leading-snug">{r.title}</p>}
      <blockquote className="mt-3 line-clamp-6 flex-1 text-[0.95rem] leading-relaxed text-ink-soft">“{r.body}”</blockquote>
      <footer className="mt-6 flex items-center gap-3 border-t border-line pt-5">
        <Link href={`/product/${r.product.slug}`} tabIndex={active ? 0 : -1} className="relative h-11 w-11 shrink-0 overflow-hidden rounded-full bg-cream" aria-label={`View ${r.product.name}`}>
          <Image src={image} alt="" fill sizes="44px" className="object-cover" />
        </Link>
        <div className="min-w-0 text-sm">
          <p className="flex flex-wrap items-center gap-x-2 font-medium">
            {r.displayName}
            {r.isVerifiedPurchase && (
              <span className="inline-flex items-center gap-1 text-xs font-normal text-success">
                <BadgeCheck className="h-3.5 w-3.5" aria-hidden /> Verified purchase
              </span>
            )}
          </p>
          <p className="truncate text-xs text-muted">
            on{" "}
            <Link href={`/product/${r.product.slug}`} tabIndex={active ? 0 : -1} className="underline-offset-2 hover:text-ink hover:underline">
              {r.product.name}
            </Link>{" "}
            · {formatDate(r.createdAt)}
          </p>
        </div>
      </footer>
    </article>
  );
}

/** Rotating 3D ring of review cards: auto-turns, drag/fling to spin, arrows and keys to step. */
function ReviewRing({ reviews }: { reviews: TestimonialReview[] }) {
  const n = reviews.length;
  const step = 360 / n;
  const stageRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);
  const state = useRef({ angle: 0, velocity: 0, target: null as number | null, dragging: false, paused: false, lastX: 0, samples: [] as { t: number; x: number }[] });
  const [front, setFront] = useState(0);
  const [cardW, setCardW] = useState(360);

  useEffect(() => {
    const onResize = () => setCardW(window.innerWidth < 640 ? Math.min(300, window.innerWidth - 64) : 360);
    onResize();
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  // Ring radius so neighbouring cards don't overlap.
  const radius = Math.max(cardW * 0.9, (cardW / 2 / Math.tan(Math.PI / n)) * 1.08);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const s = state.current;
    let raf = 0;
    let last = performance.now();
    let visible = true;
    let shownFront = -1;
    const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting));
    if (stageRef.current) io.observe(stageRef.current);

    const tick = (now: number) => {
      const dt = Math.min(0.1, (now - last) / 1000);
      last = now;
      if (!s.dragging) {
        if (s.target !== null) {
          s.angle += (s.target - s.angle) * Math.min(1, dt * 7);
          if (Math.abs(s.target - s.angle) < 0.05) {
            s.angle = s.target;
            s.target = null;
          }
        } else {
          if (!reduce && !s.paused) s.angle += AUTO_SPEED * dt;
          s.angle += s.velocity * dt;
          s.velocity *= Math.pow(DECAY, dt);
          if (Math.abs(s.velocity) < 0.5) s.velocity = 0;
        }
      }
      if (visible && ringRef.current) {
        ringRef.current.style.transform = `translateZ(${-radius}px) rotateY(${s.angle}deg)`;
        let best = 0;
        let bestAbs = 999;
        cardRefs.current.forEach((card, i) => {
          if (!card) return;
          const a = ((((i * step + s.angle) % 360) + 540) % 360) - 180; // -180..180, 0 = facing us
          const abs = Math.abs(a);
          if (abs < bestAbs) {
            bestAbs = abs;
            best = i;
          }
          const k = abs / 180;
          card.style.opacity = String(Math.max(0.12, 1 - k * 1.15));
          card.style.filter = abs > 25 ? `brightness(${1 - k * 0.25}) blur(${Math.min(3, k * 4)}px)` : "none";
          card.style.pointerEvents = abs < 40 ? "auto" : "none";
        });
        if (best !== shownFront) {
          shownFront = best;
          setFront(best);
        }
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
    };
  }, [radius, step]);

  const go = useCallback(
    (dir: 1 | -1) => {
      const s = state.current;
      s.velocity = 0;
      const base = s.target ?? Math.round(s.angle / step) * step;
      s.target = base - dir * step;
    },
    [step],
  );

  const onPointerDown = (e: React.PointerEvent) => {
    const s = state.current;
    s.dragging = true;
    s.target = null;
    s.velocity = 0;
    s.lastX = e.clientX;
    s.samples = [{ t: performance.now(), x: e.clientX }];
    try {
      e.currentTarget.setPointerCapture(e.pointerId);
    } catch {
      /* pointer already released */
    }
  };
  const onPointerMove = (e: React.PointerEvent) => {
    const s = state.current;
    if (!s.dragging) return;
    s.angle += (e.clientX - s.lastX) * 0.22;
    s.lastX = e.clientX;
    const now = performance.now();
    s.samples.push({ t: now, x: e.clientX });
    s.samples = s.samples.filter((p) => now - p.t < 100);
  };
  const onPointerUp = () => {
    const s = state.current;
    if (!s.dragging) return;
    s.dragging = false;
    const a = s.samples[0];
    const b = s.samples[s.samples.length - 1];
    // Cap the fling so a hard flick turns the ring gracefully rather than spinning it.
    if (a && b && b.t > a.t) s.velocity = Math.max(-160, Math.min(160, ((b.x - a.x) / (b.t - a.t)) * 1000 * 0.22));
  };

  return (
    <div
      className="relative"
      role="region"
      aria-roledescription="carousel"
      aria-label="Customer reviews"
      onMouseEnter={() => (state.current.paused = true)}
      onMouseLeave={() => (state.current.paused = false)}
      onFocusCapture={() => (state.current.paused = true)}
      onBlurCapture={() => (state.current.paused = false)}
      onKeyDown={(e) => {
        if (e.key === "ArrowRight") go(1);
        if (e.key === "ArrowLeft") go(-1);
      }}
    >
      <div
        ref={stageRef}
        className="relative mx-auto h-[460px] cursor-grab touch-pan-y select-none active:cursor-grabbing sm:h-[500px]"
        style={{ perspective: "1800px", perspectiveOrigin: "50% 40%" }}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={onPointerUp}
      >
        <div ref={ringRef} className="absolute left-1/2 top-6 [transform-style:preserve-3d]" style={{ width: cardW, marginLeft: -cardW / 2 }}>
          {reviews.map((r, i) => (
            <div
              key={r.id}
              ref={(el) => void (cardRefs.current[i] = el)}
              className="absolute inset-x-0 top-0 h-[400px] will-change-transform sm:h-[420px]"
              style={{ transform: `rotateY(${i * step}deg) translateZ(${radius}px)` }}
              aria-hidden={i !== front}
              role="group"
              aria-roledescription="slide"
              aria-label={`${i + 1} of ${n}`}
            >
              <ReviewCard r={r} active={i === front} />
            </div>
          ))}
        </div>
      </div>

      <div className="mt-2 flex items-center justify-center gap-4">
        <button type="button" onClick={() => go(-1)} aria-label="Previous review" className="flex h-11 w-11 items-center justify-center rounded-full border border-ink/15 bg-white transition hover:border-ink/40">
          <ChevronLeft className="h-4 w-4" />
        </button>
        <p className="min-w-16 text-center text-sm tabular-nums text-muted" aria-live="polite">
          {front + 1} / {n}
        </p>
        <button type="button" onClick={() => go(1)} aria-label="Next review" className="flex h-11 w-11 items-center justify-center rounded-full border border-ink/15 bg-white transition hover:border-ink/40">
          <ChevronRight className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}

/**
 * Shown until the first genuine review is approved and featured. The cards behind
 * the message are deliberately blank (outline stars, no names or text), so nothing
 * here can be mistaken for a customer review.
 */
function FirstReviewsPanel() {
  const reduce = useReducedMotion();
  const float = (delay: number, amp: number) =>
    reduce ? undefined : { y: [0, -amp, 0], transition: { duration: 6, repeat: Infinity, ease: "easeInOut" as const, delay } };
  const blank = (
    <div className="flex h-full flex-col rounded-[1.5rem] border border-line bg-white/80 p-7" aria-hidden>
      <div className="flex gap-1 text-bronze/40">
        {[0, 1, 2, 3, 4].map((i) => (
          <Star key={i} className="h-4 w-4" strokeWidth={1.5} />
        ))}
      </div>
      <div className="mt-6 h-3 w-2/3 rounded-full bg-sand/70" />
      <div className="mt-4 h-2.5 w-full rounded-full bg-sand/50" />
      <div className="mt-2.5 h-2.5 w-11/12 rounded-full bg-sand/50" />
      <div className="mt-2.5 h-2.5 w-4/5 rounded-full bg-sand/50" />
      <div className="mt-auto flex items-center gap-3 border-t border-line pt-5">
        <div className="h-10 w-10 rounded-full bg-sand/60" />
        <div className="h-2.5 w-24 rounded-full bg-sand/60" />
      </div>
    </div>
  );

  return (
    <div className="relative mx-auto h-[440px] max-w-4xl [perspective:1600px] sm:h-[420px]">
      {/* Blank cards behind, angled away like the 3D ring */}
      <motion.div
        className="absolute left-1/2 top-8 hidden h-[340px] w-[300px] sm:block"
        style={{ x: "-112%", z: -140, rotateY: 45, transformPerspective: 1100, opacity: 0.6, filter: "blur(1px)" }}
        animate={float(0.6, 8)}
      >
        {blank}
      </motion.div>
      <motion.div
        className="absolute left-1/2 top-8 hidden h-[340px] w-[300px] sm:block"
        style={{ x: "12%", z: -140, rotateY: -45, transformPerspective: 1100, opacity: 0.6, filter: "blur(1px)" }}
        animate={float(1.2, 8)}
      >
        {blank}
      </motion.div>

      {/* Message card in front */}
      <motion.div className="absolute left-1/2 top-0 w-[min(100%,380px)] -translate-x-1/2" animate={float(0, 10)}>
        <Tilt max={6} className="rounded-[1.5rem]">
          <div className="flex min-h-[380px] flex-col items-center justify-center rounded-[1.5rem] border border-line bg-white p-8 text-center shadow-[0_40px_80px_-40px_rgb(31_29_27/0.45)]">
            <span className="flex h-14 w-14 items-center justify-center rounded-full bg-bronze-tint">
              <Quote className="h-6 w-6 text-bronze-deep" aria-hidden />
            </span>
            <p className="mt-6 font-display text-2xl font-semibold leading-snug">Be among the first to share your thoughts</p>
            <p className="mt-3 text-[0.95rem] leading-relaxed text-muted">
              Reviews on EXEPRA come only from verified customers. Once our first customers share their experience, you&apos;ll find their words right here.
            </p>
            <Link href="/shop" className="mt-7 inline-flex items-center gap-2 rounded-full bg-ink px-6 py-3 text-sm font-medium text-white transition hover:bg-ink-soft">
              Discover the edit <ArrowRight className="h-4 w-4" aria-hidden />
            </Link>
          </div>
        </Tilt>
      </motion.div>
    </div>
  );
}

/**
 * Customer reviews, shown as a 3D carousel. Only genuine reviews are used:
 * approved, featured reviews from verified purchasers (Admin → Reviews).
 * Until the first one exists, an honest "first reviews" panel is shown.
 */
export default function Testimonials({ reviews }: { reviews: TestimonialReview[] }) {
  const empty = reviews.length === 0;
  const ring = reviews.length >= RING_MIN;
  return (
    <section className="overflow-hidden bg-gradient-to-b from-ivory via-cream to-ivory py-20 sm:py-28" aria-labelledby="testimonials-heading">
      <div className="container-page">
        <div className="mx-auto mb-10 max-w-2xl text-center sm:mb-14">
          <Reveal y={12}>
            <p className="eyebrow mb-3">Customer reviews</p>
          </Reveal>
          <RevealText id="testimonials-heading" text="In their words" className="text-3xl font-semibold sm:text-5xl" />
          <Reveal delay={0.25} y={14}>
            <p className="mt-4 text-muted">{empty ? "Honest reviews from verified customers — coming soon." : "Honest reviews from customers who bought from EXEPRA."}</p>
          </Reveal>
        </div>

        {empty ? (
          <Reveal y={40}>
            <FirstReviewsPanel />
          </Reveal>
        ) : ring ? (
          <ReviewRing reviews={reviews} />
        ) : (
          <div className={cn("mx-auto grid max-w-5xl gap-6", reviews.length === 1 ? "max-w-md" : reviews.length === 2 ? "sm:grid-cols-2 max-w-3xl" : "md:grid-cols-3")}>
            {reviews.map((r, i) => (
              <Reveal key={r.id} delay={i * 0.12}>
                <Tilt max={5} className="h-full rounded-[1.5rem]">
                  <ReviewCard r={r} />
                </Tilt>
              </Reveal>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
