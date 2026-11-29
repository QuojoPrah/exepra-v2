"use client";

import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

/**
 * A slowly flowing, twisting silk ribbon rendered with WebGL (three.js).
 *
 * Purely decorative: aria-hidden, pointer-events none. three.js is loaded on
 * demand in the browser only, and nothing renders when the visitor prefers
 * reduced motion, WebGL is unavailable, or the device looks low-powered — the
 * page underneath is complete without it. Rendering pauses while the canvas is
 * off-screen or the tab is hidden.
 */
export function SilkRibbon({ className, intensity = 1 }: { className?: string; intensity?: number }) {
  const hostRef = useRef<HTMLDivElement>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if ((navigator.hardwareConcurrency ?? 8) < 4) return;
    // Phones: the hero text fills the frame, so the ribbon would only crowd it and cost battery.
    if (!window.matchMedia("(min-width: 768px) and (pointer: fine)").matches) return;
    const probe = document.createElement("canvas");
    if (!probe.getContext("webgl2")) return;

    let disposed = false;
    let cleanup = () => {};

    (async () => {
      const THREE = await import("three");
      if (disposed) return;

      const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: "low-power" });
      renderer.setClearColor(0x000000, 0);
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
      renderer.domElement.style.width = "100%";
      renderer.domElement.style.height = "100%";
      renderer.domElement.style.display = "block";
      host.appendChild(renderer.domElement);

      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(32, 1, 0.1, 100);
      camera.position.set(0, 0, 9);

      const geometry = new THREE.PlaneGeometry(13, 0.95, 320, 48);
      const uniforms = {
        uTime: { value: 0 },
        uPointer: { value: new THREE.Vector2(0, 0) },
        uIntensity: { value: intensity },
        uShadow: { value: new THREE.Color("#9a7748") },
        uBase: { value: new THREE.Color("#e6cfa6") },
        uLight: { value: new THREE.Color("#fffaf0") },
      };

      const material = new THREE.ShaderMaterial({
        uniforms,
        transparent: true,
        depthWrite: false,
        side: THREE.DoubleSide,
        vertexShader: /* glsl */ `
          uniform float uTime;
          uniform vec2 uPointer;
          varying vec3 vWorld;
          varying vec2 vUv;

          void main() {
            vUv = uv;
            vec3 p = position;
            float x = p.x;
            float t = uTime;
            // Twist along the length, nudged by the pointer.
            float twist = sin(x * 0.42 + t * 0.32 + uPointer.x * 0.6) * 1.35 + sin(x * 0.17 - t * 0.21) * 0.6;
            float y = p.y * cos(twist);
            float z = p.y * sin(twist);
            // Gentle S-curve drift and soft ripples, like fabric in air.
            y += sin(x * 0.33 + t * 0.25) * 0.75 + uPointer.y * 0.35 * exp(-x * x * 0.03);
            z += sin(x * 0.55 - t * 0.4) * 0.55 + sin(x * 1.7 + t * 0.9) * 0.05;
            vec4 world = modelMatrix * vec4(x, y, z, 1.0);
            vWorld = world.xyz;
            gl_Position = projectionMatrix * viewMatrix * world;
          }
        `,
        fragmentShader: /* glsl */ `
          uniform vec3 uShadow;
          uniform vec3 uBase;
          uniform vec3 uLight;
          uniform float uIntensity;
          varying vec3 vWorld;
          varying vec2 vUv;

          void main() {
            vec3 n = normalize(cross(dFdx(vWorld), dFdy(vWorld)));
            vec3 v = normalize(cameraPosition - vWorld);
            if (dot(n, v) < 0.0) n = -n;
            vec3 l = normalize(vec3(-0.35, 0.75, 0.6));
            vec3 h = normalize(l + v);
            float diff = clamp(dot(n, l) * 0.5 + 0.5, 0.0, 1.0);
            float spec = pow(max(dot(n, h), 0.0), 36.0);
            float sheen = pow(1.0 - max(dot(n, v), 0.0), 2.2);
            vec3 col = mix(uShadow, uBase, smoothstep(0.05, 0.9, diff * diff));
            col = mix(col, uLight, clamp(spec * 0.9 + sheen * 0.25, 0.0, 1.0));
            // Fade the ends and soften the long edges so it never looks cut off.
            float ends = smoothstep(0.0, 0.18, vUv.x) * smoothstep(1.0, 0.78, vUv.x);
            float edges = smoothstep(0.0, 0.08, vUv.y) * smoothstep(1.0, 0.92, vUv.y);
            gl_FragColor = vec4(col, ends * edges * 0.9 * uIntensity);
          }
        `,
      });

      const mesh = new THREE.Mesh(geometry, material);
      scene.add(mesh);

      const layout = () => {
        const w = host.clientWidth;
        const h = host.clientHeight;
        if (!w || !h) return;
        renderer.setSize(w, h, false);
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
        // Keep the ribbon in the right-hand side, clear of the headline; scale with width.
        mesh.rotation.set(0.2, -0.35, 0.42);
        mesh.position.set(3.1 * Math.min(camera.aspect / 1.5, 1.4), -0.2, 0);
        mesh.scale.setScalar(Math.min(Math.max(camera.aspect / 1.5, 0.8), 1.25));
      };
      layout();
      const ro = new ResizeObserver(layout);
      ro.observe(host);

      // Pointer → smoothed uniform in [-1, 1].
      const target = new THREE.Vector2();
      const onPointer = (e: PointerEvent) => {
        target.set((e.clientX / window.innerWidth) * 2 - 1, -((e.clientY / window.innerHeight) * 2 - 1));
      };
      window.addEventListener("pointermove", onPointer, { passive: true });

      let visible = true;
      const io = new IntersectionObserver(([entry]) => {
        visible = entry.isIntersecting;
        if (visible) loop();
      });
      io.observe(host);
      const onVis = () => !document.hidden && loop();
      document.addEventListener("visibilitychange", onVis);

      const clock = new THREE.Clock();
      let raf = 0;
      let first = true;
      function loop() {
        cancelAnimationFrame(raf);
        if (disposed || !visible || document.hidden) return;
        raf = requestAnimationFrame(() => {
          uniforms.uTime.value += Math.min(clock.getDelta(), 0.05);
          uniforms.uPointer.value.lerp(target, 0.04);
          renderer.render(scene, camera);
          if (first) {
            first = false;
            setReady(true);
          }
          loop();
        });
      }
      clock.start();
      loop();

      cleanup = () => {
        cancelAnimationFrame(raf);
        ro.disconnect();
        io.disconnect();
        window.removeEventListener("pointermove", onPointer);
        document.removeEventListener("visibilitychange", onVis);
        geometry.dispose();
        material.dispose();
        renderer.dispose();
        renderer.domElement.remove();
      };
    })().catch(() => {
      /* decorative only — the hero is complete without it */
    });

    return () => {
      disposed = true;
      cleanup();
    };
  }, [intensity]);

  return (
    <div
      ref={hostRef}
      aria-hidden
      className={cn("pointer-events-none transition-opacity duration-[1600ms] ease-[var(--ease-out-soft)]", ready ? "opacity-100" : "opacity-0", className)}
    />
  );
}
