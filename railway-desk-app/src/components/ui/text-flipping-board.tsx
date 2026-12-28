import { useEffect, useMemo, useState } from "react";
import { motion } from "motion/react";
import { cn } from "@/lib/utils";

type TextFlippingBoardProps = {
  text?: string;
  rows?: string[];
  duration?: number;
  sound?: boolean;
  className?: string;
};

export function TextFlippingBoard({ text, rows, duration = 1.2, className }: TextFlippingBoardProps) {
  const message = useMemo(() => rows?.length ? rows.join("\n") : text ?? "WELCOME TO RAILWAY DESK", [rows, text]);
  const [shown, setShown] = useState(message);

  useEffect(() => {
    const timer = window.setTimeout(() => setShown(message), 80);
    return () => window.clearTimeout(timer);
  }, [message]);

  return (
    <div aria-label={shown.replaceAll("\n", " ")} role="img"
      className={cn("w-full rounded-xl border border-sky-900/80 bg-[#081d2b] p-3 shadow-[inset_0_0_35px_rgba(0,0,0,.45)]", className)}>
      <div className="flex flex-col items-center gap-1.5">
        {shown.toUpperCase().split("\n").map((line, row) => (
          <div key={row} className="flex max-w-full flex-wrap justify-center gap-[3px]">
            {Array.from(line).map((char, i) => (
              <motion.span key={row + "-" + i + "-" + char}
                initial={{ rotateX: -90, opacity: .2 }} animate={{ rotateX: 0, opacity: 1 }}
                transition={{ duration: Math.max(.18, duration / Math.max(8, line.length)), delay: i * .018, ease: [.2,.7,.2,1] }}
                className={cn("grid h-8 min-w-[19px] place-items-center rounded-[3px] border border-[#36576a] bg-gradient-to-b from-[#1a3c50] via-[#102c3e] to-[#0a2131] px-1 font-mono text-sm font-bold text-[#fff0d4] shadow-[0_2px_3px_#0008] [backface-visibility:hidden]", char === " " && "border-transparent bg-transparent shadow-none")}>
                {char === " " ? "" : char}
              </motion.span>
            ))}
          </div>
        ))}
      </div>
      <div className="mt-3 text-center text-[9px] font-bold tracking-[.2em] text-orange-300">INDIAN RAILWAYS · OPERATIONS DISPLAY</div>
    </div>
  );
}