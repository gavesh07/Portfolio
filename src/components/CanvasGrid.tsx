import { useEffect, useRef } from 'react';

interface GridNode {
  x: number;
  y: number;
  isMajor: boolean;
}

const GRID_SPACING = 36;
const INFLUENCE_RADIUS = 165;
const INFLUENCE_RADIUS_SQ = INFLUENCE_RADIUS * INFLUENCE_RADIUS;
const MAX_DISPLACEMENT = 6;

export function CanvasGrid() {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return;

    const ctx = canvas.getContext('2d', { alpha: true });
    if (!ctx) return;

    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    let reducedMotion = motionQuery.matches;
    let isVisible = true;
    let rafId: number | null = null;
    let width = 0;
    let height = 0;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    let nodes: GridNode[] = [];

    const pointer = {
      targetX: -9999,
      targetY: -9999,
      x: -9999,
      y: -9999,
      active: false,
      intensity: 0,
    };

    const rebuildNodes = () => {
      nodes = [];
      const cols = Math.floor(width / GRID_SPACING);
      const rows = Math.floor(height / GRID_SPACING);
      const offsetX = (width - cols * GRID_SPACING) * 0.5;
      const offsetY = (height - rows * GRID_SPACING) * 0.5;

      for (let r = 0; r <= rows; r += 1) {
        for (let c = 0; c <= cols; c += 1) {
          nodes.push({
            x: offsetX + c * GRID_SPACING,
            y: offsetY + r * GRID_SPACING,
            isMajor: r % 4 === 0 && c % 4 === 0,
          });
        }
      }
    };

    const resizeCanvas = () => {
      const rect = container.getBoundingClientRect();
      width = Math.max(1, Math.floor(rect.width));
      height = Math.max(1, Math.floor(rect.height));
      dpr = Math.min(window.devicePixelRatio || 1, 2);

      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      rebuildNodes();
      drawFrame();
    };

    const drawFrame = () => {
      ctx.clearRect(0, 0, width, height);

      const usePointer = !reducedMotion && pointer.intensity > 0.005;

      for (let i = 0; i < nodes.length; i += 1) {
        const node = nodes[i];
        let drawX = node.x;
        let drawY = node.y;
        let glow = 0;

        if (usePointer) {
          const dx = node.x - pointer.x;
          const dy = node.y - pointer.y;
          const distSq = dx * dx + dy * dy;

          if (distSq < INFLUENCE_RADIUS_SQ && distSq > 0.0001) {
            const dist = Math.sqrt(distSq);
            const falloff = 1 - dist / INFLUENCE_RADIUS;
            const eased = falloff * falloff;
            const push = MAX_DISPLACEMENT * eased * pointer.intensity;

            drawX += (dx / dist) * push;
            drawY += (dy / dist) * push;
            glow = eased * pointer.intensity;
          }
        }

        if (glow > 0.01) {
          const r = Math.round(244 + (255 - 244) * glow);
          const g = Math.round(244 + (77 - 244) * glow);
          const b = Math.round(245 + (0 - 245) * glow);
          const alpha = (node.isMajor ? 0.16 : 0.09) + glow * (node.isMajor ? 0.68 : 0.52);

          ctx.strokeStyle = `rgba(${r}, ${g}, ${b}, ${alpha.toFixed(3)})`;
          ctx.fillStyle = `rgba(${r}, ${g}, ${b}, ${alpha.toFixed(3)})`;
        } else {
          const baseAlpha = node.isMajor ? 0.15 : 0.08;
          ctx.strokeStyle = `rgba(244, 244, 245, ${baseAlpha})`;
          ctx.fillStyle = `rgba(244, 244, 245, ${baseAlpha})`;
        }

        if (node.isMajor) {
          const arm = 3.5 + glow * 2.5;
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.moveTo(drawX - arm, drawY);
          ctx.lineTo(drawX + arm, drawY);
          ctx.moveTo(drawX, drawY - arm);
          ctx.lineTo(drawX, drawY + arm);
          ctx.stroke();
        } else {
          const size = 1.4 + glow * 0.9;
          ctx.fillRect(drawX - size * 0.5, drawY - size * 0.5, size, size);
        }
      }
    };

    const stopLoop = () => {
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
        rafId = null;
      }
    };

    const tick = () => {
      rafId = null;
      if (!isVisible || reducedMotion || document.hidden) return;

      const targetIntensity = pointer.active ? 1 : 0;
      pointer.intensity += (targetIntensity - pointer.intensity) * 0.12;

      if (pointer.active) {
        if (pointer.x < -1000) {
          pointer.x = pointer.targetX;
          pointer.y = pointer.targetY;
        } else {
          pointer.x += (pointer.targetX - pointer.x) * 0.22;
          pointer.y += (pointer.targetY - pointer.y) * 0.22;
        }
      }

      drawFrame();

      const dx = Math.abs(pointer.targetX - pointer.x);
      const dy = Math.abs(pointer.targetY - pointer.y);
      const needsMoreFrames =
        pointer.active && (dx > 0.25 || dy > 0.25 || pointer.intensity < 0.995)
          ? true
          : !pointer.active && pointer.intensity > 0.005;

      if (needsMoreFrames) {
        rafId = window.requestAnimationFrame(tick);
      } else if (!pointer.active) {
        pointer.intensity = 0;
        pointer.x = -9999;
        pointer.y = -9999;
        drawFrame();
      }
    };

    const requestTick = () => {
      if (rafId === null && isVisible && !reducedMotion && !document.hidden) {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    const handlePointerMove = (event: PointerEvent) => {
      if (reducedMotion || !isVisible) return;
      const rect = canvas.getBoundingClientRect();
      const inside =
        event.clientX >= rect.left &&
        event.clientX <= rect.right &&
        event.clientY >= rect.top &&
        event.clientY <= rect.bottom;

      if (inside) {
        pointer.targetX = event.clientX - rect.left;
        pointer.targetY = event.clientY - rect.top;
        pointer.active = true;
        requestTick();
      } else if (pointer.active) {
        pointer.active = false;
        requestTick();
      }
    };

    const handlePointerLeave = () => {
      if (pointer.active) {
        pointer.active = false;
        requestTick();
      }
    };

    const handleVisibilityChange = () => {
      if (document.hidden) {
        stopLoop();
      } else if (isVisible && pointer.active && !reducedMotion) {
        requestTick();
      }
    };

    const handleMotionChange = (event: MediaQueryListEvent) => {
      reducedMotion = event.matches;
      if (reducedMotion) {
        stopLoop();
        pointer.active = false;
        pointer.intensity = 0;
      }
      drawFrame();
    };

    const resizeObserver = new ResizeObserver(resizeCanvas);
    resizeObserver.observe(container);

    const intersectionObserver = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry) return;
        isVisible = entry.isIntersecting;
        if (!isVisible) {
          stopLoop();
        } else {
          drawFrame();
          if (pointer.active && !reducedMotion) {
            requestTick();
          }
        }
      },
      { threshold: 0.01 },
    );
    intersectionObserver.observe(container);

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    document.addEventListener('mouseleave', handlePointerLeave);
    window.addEventListener('blur', handlePointerLeave);
    document.addEventListener('visibilitychange', handleVisibilityChange);
    motionQuery.addEventListener('change', handleMotionChange);

    resizeCanvas();

    return () => {
      stopLoop();
      resizeObserver.disconnect();
      intersectionObserver.disconnect();
      window.removeEventListener('pointermove', handlePointerMove);
      document.removeEventListener('mouseleave', handlePointerLeave);
      window.removeEventListener('blur', handlePointerLeave);
      document.removeEventListener('visibilitychange', handleVisibilityChange);
      motionQuery.removeEventListener('change', handleMotionChange);
    };
  }, []);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      <canvas ref={canvasRef} className="block h-full w-full" />
    </div>
  );
}
