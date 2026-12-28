import { memo, useEffect, useMemo, useRef, useState } from "react";
import { motion } from "motion/react";
import { cn } from "@/lib/utils";

type Props = { text?: string; rows?: string[]; duration?: number; sound?: boolean; className?: string };
const CHARS = " ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!@#$()-+&;:'\"%,./?°";
const COLORS = ["red", "orange", "yellow", "green", "blue", "violet", "white"];

function wrapText(value: string, cols = 22) {
  const result: string[] = [];
  for (const paragraph of value.split("\n")) {
    let line = "";
    for (const word of paragraph.trim().split(/\s+/).filter(Boolean)) {
      if (line && line.length + 1 + word.length > cols) { result.push(line); line = word; }
      else line = line ? line + " " + word : word;
    }
    result.push(line);
  }
  return result.filter((line, i) => line !== "" || result.length === 1).slice(0, 6);
}

function makeGrid(text: string, rows?: string[]) {
  const grid = Array.from({ length: 6 }, () => Array(22).fill(" "));
  const lines = rows?.length ? rows.slice(0, 6) : wrapText(text);
  const top = rows?.length ? 0 : Math.max(0, Math.floor((6 - lines.length) / 2));
  lines.forEach((line, r) => {
    const chars = Array.from(line.slice(0, 22));
    const left = rows?.length ? 0 : Math.floor((22 - chars.length) / 2);
    chars.forEach((char, c) => { if (left + c < 22) grid[top + r][left + c] = char; });
  });
  return grid;
}

const FlapCell = memo(function FlapCell({ target, delay, stepMs }: { target: string; delay: number; stepMs: number }) {
  const [face, setFace] = useState(" ");
  const [accent, setAccent] = useState("");
  const [flip, setFlip] = useState(0);
  const current = useRef(" ");
  const targetRef = useRef<string | null>(null);
  const timers = useRef<ReturnType<typeof setTimeout>[]>([]);

  useEffect(() => {
    timers.current.forEach(clearTimeout);
    timers.current = [];
    const normalized = CHARS.includes(target.toUpperCase()) ? target.toUpperCase() : " ";
    if (targetRef.current === normalized) return;
    targetRef.current = normalized;
    if (normalized === " " && current.current === " ") return;
    const count = normalized === " " ? 7 + Math.floor(Math.random() * 5) : 20 + Math.floor(Math.random() * 13);
    const step = (n: number) => {
      const last = n === count;
      const next = last ? normalized : CHARS[1 + Math.floor(Math.random() * (CHARS.length - 1))];
      const color = last ? "" : Math.random() < 0.22 ? COLORS[Math.floor(Math.random() * COLORS.length)] : "";
      current.current = next;
      setFace(next);
      setAccent(color);
      setFlip(v => v + 1);
      if (!last) timers.current.push(setTimeout(() => step(n + 1), stepMs));
    };
    timers.current.push(setTimeout(() => step(1), delay));
    return () => { timers.current.forEach(clearTimeout); timers.current = []; };
  }, [target, delay, stepMs]);

  return (
    <motion.div
      className={cn("relative aspect-[3/6] min-w-0 overflow-hidden rounded-[3px] border border-black bg-gradient-to-b from-neutral-800 via-neutral-950 to-neutral-800 shadow-[inset_0_0_0_1px_#292929,0_2px_3px_#000]", accent && `accent-${accent}`)}
      initial={{ rotateX: 0 }}
      animate={{ rotateX: flip % 2 ? [-7, 0] : 0 }}
      transition={{ duration: 0.22 }}
    >
      <div className="absolute inset-0 flex items-center justify-center font-mono text-[clamp(7px,1.5vw,19px)] font-extrabold leading-none text-white">{face === " " ? "" : face}</div>
      <div className="absolute inset-x-0 top-1/2 z-10 h-[2px] -translate-y-1/2 bg-black shadow-[0_1px_0_#5555]" />
      <div className="absolute inset-x-[3px] bottom-[4px] h-[18%] opacity-30 [background:repeating-linear-gradient(to_bottom,#888_0_1px,transparent_1px_4px)]" />
    </motion.div>
  );
});

export function TextFlippingBoard({ text, rows, duration = 1.2, className }: Props) {
  const grid = useMemo(() => makeGrid(text ?? "WELCOME TO RAILWAY DESK", rows), [text, rows]);
  const stepMs = Math.max(32, 48 * (duration / 1.2));
  return (
    <div role="img" aria-label={(text ?? rows?.join(" ") ?? "Railway Desk") + " · split-flap information board"}
      className={cn("mx-auto w-full max-w-5xl rounded-2xl border border-neutral-700 bg-neutral-900 p-3 shadow-[0_14px_35px_#0005]", className)}>
      <div className="rounded-xl bg-black p-3 sm:p-5">
        <div className="grid grid-cols-[repeat(22,minmax(0,1fr))] gap-[3px] sm:gap-[5px]">
          {grid.flatMap((line, r) => line.map((char, c) => (
            <FlapCell key={r + "-" + c} target={char} delay={c * 17 + r * 22} stepMs={stepMs} />
          )))}
        </div>
        <div className="mt-3 text-center text-[9px] font-extrabold tracking-[.2em] text-orange-300">INDIAN RAILWAYS · OPERATIONS DISPLAY</div>
      </div>
    </div>
  );
}
