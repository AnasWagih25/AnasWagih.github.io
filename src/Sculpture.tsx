import { useEffect, useRef, useState } from "react";
import { Pause, Play } from "lucide-react";
import { createRenderer } from "./matrix";

const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");

export function Sculpture({ dark }: { dark: boolean }) {
  const [paused, setPaused] = useState(reduced.matches);
  const canvas = useRef<HTMLCanvasElement>(null);
  const state = useRef({ x: 0, y: 0, t: 0 });
  const dragging = useRef<{ x: number; y: number } | null>(null);
  const cursor = useRef<{ x: number; y: number } | null>(null);
  const paint = useRef((_dt = 0) => {});

  useEffect(() => {
    const draw = createRenderer(canvas.current!);
    paint.current = (dt = 0) => {
      const { x, y, t } = state.current;
      draw(t, y, x, dt, cursor.current);
    };
    const onChange = () => setPaused(reduced.matches);
    reduced.addEventListener("change", onChange);
    const size = new ResizeObserver(() => paint.current());
    size.observe(canvas.current!);
    return () => {
      size.disconnect();
      reduced.removeEventListener("change", onChange);
    };
  }, []);

  useEffect(() => {
    paint.current();
  }, [dark]);
  useEffect(() => {
    let frame = 0,
      last = 0;
    function tick(now: number) {
      if (now - last >= 1000 / 45) {
        const dt = Math.min((now - last) / 1000, 0.045);
        if (!dragging.current) state.current.t += dt;
        paint.current(dt);
        last = now;
      }
      frame = requestAnimationFrame(tick);
    }
    const observer = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(frame);
      if (entry.isIntersecting && !paused) frame = requestAnimationFrame(tick);
    });
    observer.observe(canvas.current!);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [paused]);

  return (
    <figure className="sculpture" aria-label="Interactive dot matrix">
      <div className="plot">
        <i />
        <i />
        <i />
        <i />
        <canvas
          ref={canvas}
          tabIndex={0}
          role="img"
          aria-label="Dots forming a knot, a wave and a rippled sphere. Drag or use arrow keys to rotate."
          onPointerDown={(e) => {
            cursor.current = null;
            e.currentTarget.setPointerCapture(e.pointerId);
            dragging.current = { x: e.clientX, y: e.clientY };
          }}
          onPointerMove={(e) => {
            const start = dragging.current;
            if (start) {
              state.current.x += (e.clientX - start.x) * 0.009;
              state.current.y -= (e.clientY - start.y) * 0.009;
              dragging.current = { x: e.clientX, y: e.clientY };
              if (paused) paint.current();
            } else if (!paused && e.pointerType === "mouse") {
              const rect = e.currentTarget.getBoundingClientRect();
              cursor.current = {
                x: (500 * (e.clientX - rect.left)) / rect.width - 250,
                y: (500 * (e.clientY - rect.top)) / rect.height - 250,
              };
            }
          }}
          onPointerLeave={() => {
            cursor.current = null;
          }}
          onLostPointerCapture={() => {
            dragging.current = null;
          }}
          onKeyDown={(e) => {
            if (!e.key.startsWith("Arrow")) return;
            e.preventDefault();
            state.current.x +=
              Number(e.key === "ArrowRight") * 0.15 -
              Number(e.key === "ArrowLeft") * 0.15;
            state.current.y +=
              Number(e.key === "ArrowUp") * 0.15 -
              Number(e.key === "ArrowDown") * 0.15;
            paint.current();
          }}
        />
      </div>
      <figcaption>
        <span>Drag to rotate</span>
        <button
          className="play"
          aria-label={paused ? "Play animation" : "Pause animation"}
          onClick={() => setPaused(!paused)}
        >
          {paused ? <Play /> : <Pause />}
        </button>
      </figcaption>
    </figure>
  );
}
