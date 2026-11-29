"use client";

import Image from "next/image";
import Link from "next/link";
import { animate, motion, useAnimationFrame, useMotionValue, useReducedMotion, useTransform, type MotionValue } from "framer-motion";
import { ArrowUpRight, ChevronLeft, ChevronRight } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { SectionHeading } from "@/components/home/section-heading";
import { FALLBACK_IMAGE } from "@/lib/site";

export type RingItem = { id: string; href: string; title: string; kicker: string; image: string | null };

const SPEED = 6; // degrees per second when idling

/**
 * "Explore the edit": cards arranged on a slowly turning 3D ring.
 * Drag (or swipe) to spin it, use the arrows, or tab through the links — the
 * ring turns to bring the focused card to the front. With reduced motion it
 * doesn't idle-spin and moves instantly.
 */
export default function ShowcaseRing({ items }: { items: RingItem[] }) {
  const reduce = useReducedMotion();
  const rotation = useMotionValue(0);
  const [hovering, setHovering] = useState(false);
  const [card, setCard] = useState({ w: 260, h: 340 });
  const drag = useRef<{ x: number; start: number; moved: boolean } | null>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const n = items.length;
  const step = 360 / Math.max(n, 1);
  const radius = Math.round(card.w / 2 / Math.tan(Math.PI / Math.max(n, 3)) + card.w * 0.18);

  useEffect(() => {
    const el = stageRef.current;
    if (!el) return;
    const fit = () => {
      const w = el.clientWidth < 640 ? 190 : el.clientWidth < 1024 ? 230 : 270;
      setCard({ w, h: Math.round(w * 1.3) });
    };
    fit();
    const ro = new ResizeObserver(fit);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  useAnimationFrame((_, delta) => {
    if (reduce || hovering || drag.current) return;
    rotation.set(rotation.get() - (SPEED * delta) / 1000);
  });

  const snapTo = (deg: number) => {
    if (reduce) rotation.set(deg);
    else animate(rotation, deg, { type: "spring", stiffness: 70, damping: 18 });
  };
  const nearest = () => Math.round(rotation.get() / step) * step;
  const go = (dir: number) => snapTo(nearest() - dir * step);
  // Bring card i to the front by the shortest way round.
  const focusCard = (i: number) => {
    const target = -i * step;
    const current = rotation.get();
    const turns = Math.round((current - target) / 360);
    snapTo(target + turns * 360);
  };

  if (n < 3) return null;

  return (
    <section className="overflow-hidden py-20 sm:py-28" aria-labelledby="ring-heading">
      <div className="container-page">
        <div id="ring-heading">
          <SectionHeading eyebrow="Explore the edit" title="Turn the ring, find your edit" description="Drag to spin, or use the arrows — every card leads to a collection." href="/collections" linkLabel="All collections" />
        </div>
      </div>

      <div
        ref={stageRef}
        className="relative mx-auto flex touch-pan-y select-none items-center justify-center [perspective:1600px]"
        style={{ height: card.h + 120 }}
        onPointerEnter={() => setHovering(true)}
        onPointerLeave={() => {
          setHovering(false);
          drag.current = null;
        }}
        onPointerDown={(e) => {
          drag.current = { x: e.clientX, start: rotation.get(), moved: false };
        }}
        onPointerMove={(e) => {
          if (!drag.current) return;
          const dx = e.clientX - drag.current.x;
          if (Math.abs(dx) > 4) drag.current.moved = true;
          rotation.set(drag.current.start + dx * 0.25);
        }}
        onPointerUp={() => {
          if (drag.current?.moved) snapTo(nearest());
          setTimeout(() => (drag.current = null), 0);
        }}
        onClickCapture={(e) => {
          // A drag shouldn't open the card it ends on.
          if (drag.current?.moved) {
            e.preventDefault();
            e.stopPropagation();
          }
        }}
      >
        {/* Soft floor reflection for depth */}
        <div aria-hidden className="pointer-events-none absolute bottom-6 left-1/2 h-24 w-[min(80%,900px)] -translate-x-1/2 rounded-[50%] bg-ink/10 blur-2xl" />
        <motion.ul className="relative [transform-style:preserve-3d]" style={{ width: card.w, height: card.h, rotateY: rotation, z: -radius }}>
          {items.map((item, i) => (
            <RingCard key={item.id} item={item} index={i} step={step} radius={radius} rotation={rotation} card={card} onFocus={() => focusCard(i)} />
          ))}
        </motion.ul>
      </div>

      <div className="mt-2 flex items-center justify-center gap-3">
        <button type="button" onClick={() => go(-1)} aria-label="Previous card" className="flex h-11 w-11 items-center justify-center rounded-full border border-line bg-white shadow-soft transition hover:border-ink/40">
          <ChevronLeft className="h-4 w-4" />
        </button>
        <button type="button" onClick={() => go(1)} aria-label="Next card" className="flex h-11 w-11 items-center justify-center rounded-full border border-line bg-white shadow-soft transition hover:border-ink/40">
          <ChevronRight className="h-4 w-4" />
        </button>
      </div>
    </section>
  );
}

function RingCard({ item, index, step, radius, rotation, card, onFocus }: { item: RingItem; index: number; step: number; radius: number; rotation: MotionValue<number>; card: { w: number; h: number }; onFocus: () => void }) {
  const angle = index * step;
  // How much this card faces the viewer (1 = front, -1 = back).
  const facing = useTransform(rotation, (r) => Math.cos(((r + angle) * Math.PI) / 180));
  const opacity = useTransform(facing, [-1, 0, 1], [0.18, 0.55, 1]);
  const brightness = useTransform(facing, [-1, 1], [0.55, 1]);
  const filter = useTransform(brightness, (b) => `brightness(${b})`);
  return (
    <motion.li
      className="absolute inset-0 [backface-visibility:hidden]"
      style={{ transform: `rotateY(${angle}deg) translateZ(${radius}px)`, opacity, width: card.w, height: card.h }}
    >
      <motion.div style={{ filter }} className="h-full">
        <Link
          href={item.href}
          onFocus={onFocus}
          draggable={false}
          className="group relative block h-full overflow-hidden rounded-[var(--radius-card)] bg-cream shadow-lift outline-offset-4"
        >
          <Image src={item.image ?? FALLBACK_IMAGE} alt="" fill draggable={false} sizes="270px" className="object-cover transition duration-700 group-hover:scale-[1.05]" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" aria-hidden />
          <div className="absolute inset-x-0 bottom-0 p-5 text-white">
            <p className="text-[0.68rem] font-semibold uppercase tracking-[0.22em] text-white/75">{item.kicker}</p>
            <h3 className="mt-1.5 text-xl font-semibold leading-tight">{item.title}</h3>
            <span className="mt-3 inline-flex items-center gap-1.5 text-xs font-medium uppercase tracking-[0.16em]">
              Explore <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden />
            </span>
          </div>
        </Link>
      </motion.div>
    </motion.li>
  );
}
