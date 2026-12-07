"use client";

import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "framer-motion";

const GLYPHS = "АБВГДЕКЛМНОПРСТУЯABCDEKLMNOPRSTU0123456789";

type Variant = "city" | "price";

/**
 * A row of split-flap tiles. When `text` changes, each tile shuffles through a
 * few random glyphs (left to right) and settles on the new character.
 * The first render shows the final text, so server HTML is already correct.
 */
export default function SplitFlap({
  text,
  length,
  variant = "city",
  align = "left",
  size = "md",
}: {
  text: string;
  length: number;
  variant?: Variant;
  align?: "left" | "right";
  size?: "sm" | "md";
}) {
  const reduced = useReducedMotion();
  const target = (align === "right" ? text.padStart(length) : text.padEnd(length)).slice(0, length);
  const [shown, setShown] = useState(target);
  const shownRef = useRef(target);
  const mounted = useRef(false);

  useEffect(() => {
    if (!mounted.current) {
      mounted.current = true;
      return;
    }
    if (reduced) {
      shownRef.current = target;
      setShown(target);
      return;
    }
    const chars = shownRef.current.padEnd(length).split("");
    const settleAt = target.split("").map((_, i) => 3 + i); // later tiles settle later
    let tick = 0;
    const id = window.setInterval(() => {
      tick += 1;
      let done = true;
      for (let i = 0; i < length; i++) {
        if (tick < settleAt[i] && !(target[i] === " " && chars[i] === " ")) {
          done = false;
          chars[i] = GLYPHS[Math.floor(Math.random() * GLYPHS.length)];
        } else {
          chars[i] = target[i];
        }
      }
      shownRef.current = chars.join("");
      setShown(shownRef.current);
      if (done) window.clearInterval(id);
    }, 55);
    return () => window.clearInterval(id);
  }, [target, reduced, length]);

  const dims =
    size === "sm"
      ? "w-[20px] h-[30px] text-[16px] sm:w-[26px] sm:h-[36px] sm:text-[20px]"
      : "w-[19px] h-[28px] text-[15px] sm:w-[28px] sm:h-[38px] sm:text-[21px] lg:w-[34px] lg:h-[46px] lg:text-[26px]";

  return (
    <div className="flex gap-[2px] sm:gap-1" aria-hidden="true">
      {shown.split("").map((ch, i) => {
        const empty = ch === " ";
        const look =
          variant === "price"
            ? empty
              ? "is-blank bg-transparent"
              : "is-price bg-brand text-white"
            : empty
              ? "bg-[#E9EEF5]"
              : "bg-white text-ink shadow-[0_1px_2px_rgba(10,22,40,0.08)]";
        return (
          <span key={i} className={`flap-tile ${dims} ${look}`}>
            {empty ? "" : ch}
          </span>
        );
      })}
    </div>
  );
}
