"use client";

import { useEffect, useRef } from "react";

type Node3D = {
  x: number;
  y: number;
  z: number;
  layer: number;
  pulseOffset: number;
};

export function NeuralCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let animationId = 0;
    let width = 0;
    let height = 0;
    let mouseX = 0;
    let mouseY = 0;
    let targetRotX = 0.25;
    let targetRotY = 0;

    // Build a 3D geodesic-like neural sphere + inner core
    const nodes: Node3D[] = [];
    const totalNodes = 42;
    const goldenAngle = Math.PI * (3 - Math.sqrt(5));

    for (let i = 0; i < totalNodes; i += 1) {
      const y = 1 - (i / (totalNodes - 1)) * 2;
      const radiusAtY = Math.sqrt(1 - y * y);
      const theta = goldenAngle * i;
      const shell = i < 12 ? 0.52 : 1.0;
      nodes.push({
        x: Math.cos(theta) * radiusAtY * shell,
        y: y * shell,
        z: Math.sin(theta) * radiusAtY * shell,
        layer: i < 12 ? 0 : 1,
        pulseOffset: i * 0.45,
      });
    }

    const edges: [number, number][] = [];
    for (let i = 0; i < nodes.length; i += 1) {
      for (let j = i + 1; j < nodes.length; j += 1) {
        const dx = nodes[i].x - nodes[j].x;
        const dy = nodes[i].y - nodes[j].y;
        const dz = nodes[i].z - nodes[j].z;
        const d = Math.hypot(dx, dy, dz);
        if (d < 0.72) {
          edges.push([i, j]);
        }
      }
    }

    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = parent.clientWidth;
      height = parent.clientHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const handlePointerMove = (event: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      mouseX = ((event.clientX - rect.left) / rect.width - 0.5) * 0.65;
      mouseY = ((event.clientY - rect.top) / rect.height - 0.5) * 0.65;
    };

    let rotY = 0;
    let rotX = 0.25;
    let time = 0;

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      if (!prefersReduced) {
        time += 0.02;
        targetRotY += 0.0038;
        rotY += (targetRotY + mouseX - rotY) * 0.06;
        rotX += (0.25 + mouseY - rotX) * 0.06;
      }

      const cx = width / 2;
      const cy = height / 2 - 22;
      const scale = Math.min(width, height) * 0.34;
      const fov = 3.2;

      // Ambient core glow
      const coreGlow = ctx.createRadialGradient(cx, cy, 4, cx, cy, scale * 1.15);
      coreGlow.addColorStop(0, "rgba(139, 92, 246, 0.22)");
      coreGlow.addColorStop(0.5, "rgba(34, 211, 238, 0.09)");
      coreGlow.addColorStop(1, "rgba(8, 11, 20, 0)");
      ctx.fillStyle = coreGlow;
      ctx.beginPath();
      ctx.arc(cx, cy, scale * 1.15, 0, Math.PI * 2);
      ctx.fill();

      const cosY = Math.cos(rotY);
      const sinY = Math.sin(rotY);
      const cosX = Math.cos(rotX);
      const sinX = Math.sin(rotX);

      const projected = nodes.map((node) => {
        const x1 = node.x * cosY - node.z * sinY;
        const z1 = node.z * cosY + node.x * sinY;
        const y2 = node.y * cosX - z1 * sinX;
        const z2 = z1 * cosX + node.y * sinX;
        const perspective = fov / (fov + z2 + 1.5);
        return {
          sx: cx + x1 * scale * perspective,
          sy: cy + y2 * scale * perspective,
          z: z2,
          perspective,
          layer: node.layer,
          pulseOffset: node.pulseOffset,
        };
      });

      // Draw synaptic edges
      for (let i = 0; i < edges.length; i += 1) {
        const [aIdx, bIdx] = edges[i];
        const a = projected[aIdx];
        const b = projected[bIdx];
        const depth = (a.z + b.z) * 0.5;
        const alpha = Math.max(0.08, Math.min(0.42, 0.26 - depth * 0.14));

        const grad = ctx.createLinearGradient(a.sx, a.sy, b.sx, b.sy);
        grad.addColorStop(0, `rgba(139, 92, 246, ${alpha})`);
        grad.addColorStop(1, `rgba(34, 211, 238, ${alpha})`);

        ctx.beginPath();
        ctx.moveTo(a.sx, a.sy);
        ctx.lineTo(b.sx, b.sy);
        ctx.strokeStyle = grad;
        ctx.lineWidth = a.layer === 0 || b.layer === 0 ? 1.25 : 0.9;
        ctx.stroke();
      }

      // Draw nodes back-to-front
      const sorted = projected
        .map((p, index) => ({ ...p, index }))
        .sort((a, b) => b.z - a.z);

      for (const p of sorted) {
        const pulse = prefersReduced ? 1 : 0.85 + Math.sin(time * 1.8 + p.pulseOffset) * 0.25;
        const radius = (p.layer === 0 ? 3.8 : 2.9) * p.perspective * pulse;
        const isCyan = p.index % 3 === 0 || p.layer === 0;

        ctx.beginPath();
        ctx.arc(p.sx, p.sy, radius * 2.1, 0, Math.PI * 2);
        ctx.fillStyle = isCyan ? "rgba(34, 211, 238, 0.16)" : "rgba(139, 92, 246, 0.16)";
        ctx.fill();

        ctx.beginPath();
        ctx.arc(p.sx, p.sy, radius, 0, Math.PI * 2);
        ctx.fillStyle = isCyan ? "#22D3EE" : "#A78BFA";
        ctx.fill();
      }

      if (!prefersReduced) {
        animationId = window.requestAnimationFrame(render);
      }
    };

    resize();
    render();
    window.addEventListener("resize", resize);
    canvas.addEventListener("pointermove", handlePointerMove);

    return () => {
      window.cancelAnimationFrame(animationId);
      window.removeEventListener("resize", resize);
      canvas.removeEventListener("pointermove", handlePointerMove);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-label="Interactive 3D neural network visualization"
      role="img"
      className="h-full w-full touch-pan-y cursor-grab active:cursor-grabbing"
    />
  );
}
