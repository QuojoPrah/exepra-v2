"use client";

import { motion, useMotionValue, useReducedMotion, useScroll, useSpring, useTransform } from "framer-motion";
import { useRef } from "react";
import { cn } from "@/lib/utils";

const fine = () => typeof window !== "undefined" && window.matchMedia("(pointer: fine)").matches;

/**
 * Gently tilts its content in 3D toward the mouse (desktop only).
 * `glare` adds a soft light that follows the cursor across the surface;
 * children can float above the surface with `translateZ` (see DepthLayer).
 */
export function Tilt({ children, className, max = 6, glare = false }: { children: React.ReactNode; className?: string; max?: number; glare?: boolean }) {
  const reduce = useReducedMotion();
  const rx = useSpring(0, { stiffness: 200, damping: 20 });
  const ry = useSpring(0, { stiffness: 200, damping: 20 });
  const gx = useMotionValue(50);
  const gy = useMotionValue(50);
  const gOpacity = useSpring(0, { stiffness: 160, damping: 22 });
  const background = useTransform([gx, gy], ([x, y]) => `radial-gradient(circle at ${x}% ${y}%, rgb(255 255 255 / 0.35), rgb(255 255 255 / 0) 55%)`);
  if (reduce) return <div className={className}>{children}</div>;
  return (
    <motion.div
      className={cn("relative [transform-style:preserve-3d]", className)}
      style={{ rotateX: rx, rotateY: ry, transformPerspective: 900 }}
      onPointerMove={(e) => {
        if (!fine()) return;
        const r = e.currentTarget.getBoundingClientRect();
        const px = (e.clientX - r.left) / r.width;
        const py = (e.clientY - r.top) / r.height;
        ry.set((px - 0.5) * max * 2);
        rx.set(-(py - 0.5) * max * 2);
        gx.set(px * 100);
        gy.set(py * 100);
        gOpacity.set(1);
      }}
      onPointerLeave={() => {
        rx.set(0);
        ry.set(0);
        gOpacity.set(0);
      }}
    >
      {children}
      {glare && <motion.div aria-hidden className="pointer-events-none absolute inset-0 z-10 rounded-[inherit] mix-blend-soft-light" style={{ background, opacity: gOpacity }} />}
    </motion.div>
  );
}

/** Lifts its content toward the viewer inside a <Tilt>, for a layered 3D look. */
export function DepthLayer({ children, className, depth = 40 }: { children: React.ReactNode; className?: string; depth?: number }) {
  return (
    <div className={cn("[transform-style:preserve-3d]", className)} style={{ transform: `translateZ(${depth}px)` }}>
      {children}
    </div>
  );
}

/** Pulls its content slightly toward the cursor, like a magnet (desktop only). */
export function Magnetic({ children, className, strength = 0.3 }: { children: React.ReactNode; className?: string; strength?: number }) {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const x = useSpring(useMotionValue(0), { stiffness: 220, damping: 16 });
  const y = useSpring(useMotionValue(0), { stiffness: 220, damping: 16 });
  if (reduce) return <div className={cn("inline-block", className)}>{children}</div>;
  return (
    <motion.div
      ref={ref}
      className={cn("inline-block", className)}
      style={{ x, y }}
      onPointerMove={(e) => {
        if (!fine() || !ref.current) return;
        const r = ref.current.getBoundingClientRect();
        x.set((e.clientX - (r.left + r.width / 2)) * strength);
        y.set((e.clientY - (r.top + r.height / 2)) * strength);
      }}
      onPointerLeave={() => {
        x.set(0);
        y.set(0);
      }}
    >
      {children}
    </motion.div>
  );
}

/** Thin bronze line across the top of the page that fills as you scroll. */
export function ScrollProgress() {
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 30, restDelta: 0.001 });
  const opacity = useTransform(scrollYProgress, [0, 0.02], [0, 1]);
  if (reduce) return null;
  return <motion.div className="fixed inset-x-0 top-0 z-[70] h-[2px] origin-left bg-bronze" style={{ scaleX, opacity }} aria-hidden />;
}
