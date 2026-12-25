import { useEffect, useRef, useState, type PointerEvent } from "react";
import { RotateCw } from "lucide-react";

const W = 960;
const H = 720;

interface Props {
  src: string;
  onApply: (image: string) => void;
  onCancel: () => void;
}

export default function ImageCropper({ src, onApply, onCancel }: Props) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const last = useRef<{ x: number; y: number } | null>(null);
  const [img, setImg] = useState<HTMLImageElement | null>(null);
  const [failed, setFailed] = useState(false);
  const [view, setView] = useState({ zoom: 1, turn: 0, x: 0, y: 0 });

  useEffect(() => {
    const el = new Image();
    el.onload = () => setImg(el);
    el.onerror = () => setFailed(true);
    el.src = src;
  }, [src]);

  const measure = (el: HTMLImageElement, zoom: number, turn: number) => {
    const [w, h] = turn % 2 ? [el.height, el.width] : [el.width, el.height];
    const scale = Math.max(W / w, H / h) * zoom;
    return { scale, maxX: (w * scale - W) / 2, maxY: (h * scale - H) / 2 };
  };

  // Keeps the picture covering the whole frame.
  const update = (patch: Partial<typeof view>) =>
    setView((v) => {
      const next = { ...v, ...patch };
      if (!img) return next;
      const { maxX, maxY } = measure(img, next.zoom, next.turn);
      return {
        ...next,
        x: Math.min(maxX, Math.max(-maxX, next.x)),
        y: Math.min(maxY, Math.max(-maxY, next.y)),
      };
    });

  useEffect(() => {
    const ctx = canvas.current?.getContext("2d");
    if (!ctx || !img) return;
    ctx.save();
    ctx.clearRect(0, 0, W, H);
    ctx.translate(W / 2 + view.x, H / 2 + view.y);
    ctx.rotate((view.turn * Math.PI) / 2);
    const { scale } = measure(img, view.zoom, view.turn);
    ctx.scale(scale, scale);
    ctx.drawImage(img, -img.width / 2, -img.height / 2);
    ctx.restore();
  }, [img, view]);

  const drag = (e: PointerEvent<HTMLCanvasElement>) => {
    if (!last.current) return;
    const ratio = W / e.currentTarget.clientWidth;
    const dx = (e.clientX - last.current.x) * ratio;
    const dy = (e.clientY - last.current.y) * ratio;
    last.current = { x: e.clientX, y: e.clientY };
    update({ x: view.x + dx, y: view.y + dy });
  };

  return (
    <div className="mt-5 space-y-4">
      {failed ? (
        <p role="alert" className="text-red-300">
          This picture can’t be opened. Try a JPG or PNG.
        </p>
      ) : (
        <>
          <canvas
            ref={canvas}
            width={W}
            height={H}
            tabIndex={0}
            aria-label="Picture position. Drag or use arrow keys."
            className="w-full cursor-grab touch-none rounded-xl bg-black active:cursor-grabbing"
            onPointerDown={(e) => {
              e.currentTarget.setPointerCapture(e.pointerId);
              last.current = { x: e.clientX, y: e.clientY };
            }}
            onPointerMove={drag}
            onPointerUp={() => (last.current = null)}
            onPointerCancel={() => (last.current = null)}
            onKeyDown={(e) => {
              const moves: Record<string, [number, number]> = {
                ArrowLeft: [-20, 0],
                ArrowRight: [20, 0],
                ArrowUp: [0, -20],
                ArrowDown: [0, 20],
              };
              const move = moves[e.key];
              if (!move) return;
              e.preventDefault();
              update({ x: view.x + move[0], y: view.y + move[1] });
            }}
          />
          <label className="flex items-center gap-3 text-sm">
            Zoom
            <input
              type="range"
              min={1}
              max={3}
              step={0.01}
              value={view.zoom}
              className="flex-1 accent-accent"
              onChange={(e) => update({ zoom: Number(e.target.value) })}
            />
          </label>
          <div className="flex gap-2">
            <button
              type="button"
              className="btn"
              onClick={() => update({ turn: (view.turn + 1) % 4 })}
            >
              <RotateCw size={16} /> Rotate
            </button>
            <button
              type="button"
              className="btn"
              onClick={() => update({ zoom: 1, turn: 0, x: 0, y: 0 })}
            >
              Reset
            </button>
          </div>
        </>
      )}
      <div className="flex justify-end gap-2">
        <button type="button" className="btn" onClick={onCancel}>
          Cancel
        </button>
        <button
          type="button"
          className="btn btn-primary"
          disabled={!img}
          onClick={() =>
            canvas.current &&
            onApply(canvas.current.toDataURL("image/jpeg", 0.82))
          }
        >
          Use picture
        </button>
      </div>
    </div>
  );
}
