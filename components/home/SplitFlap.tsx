"use client";

import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "framer-motion";

/*
 * Split-flap board, like a Solari departure board at an airport.
 *
 * Every tile has a top and a bottom half. On a change the tile walks through
 * the drum one character at a time; each step folds the old top half down
 * (rotateX 0 → -90°) and lets the new bottom half fall into place
 * (rotateX 90° → 0). Tiles start left to right with a small stagger.
 */

/** Separate drums, so cities never pass through digits or ₸ and prices never
 *  pass through letters. Characters outside a shared drum flip directly. */
const DRUMS = [" АБВГДЕЁЖЗИЙКЛМНОПРСТУФХЦЧШЩЪЫЬЭЮЯ", " ABCDEFGHIJKLMNOPQRSTUVWXYZ", "0123456789"];
/** ms per single flip (must be ≥ 2 × --flap-half in globals.css) */
const STEP_MS = 90;
/** Max intermediate characters before landing on the target */
const MAX_STEPS = 7;
/** Delay between neighbouring tiles starting to flip */
const STAGGER_MS = 45;

/** Characters the drum passes through to get from `from` to `to` (ends with `to`). */
function drumPath(from: string, to: string): string[] {
  if (from === to) return [];
  const drum = DRUMS.find((d) => d.includes(from) && d.includes(to));
  if (!drum) return [to];
  const iTo = drum.indexOf(to);
  const iFrom = drum.indexOf(from);
  const dist = (iTo - iFrom + drum.length) % drum.length;
  const n = Math.min(dist, MAX_STEPS);
  const seq: string[] = [];
  for (let k = n - 1; k >= 0; k--) {
    const c = drum[(iTo - k + drum.length) % drum.length];
    // skip the blank flap mid-walk: it would flash the tile's empty colour
    if (c !== " " || k === 0) seq.push(c);
  }
  return seq;
}

type Variant = "city" | "price";

function tileLook(variant: Variant, ch: string) {
  const blank = ch === " ";
  if (variant === "price") return blank ? "is-blank bg-transparent" : "is-price bg-brand text-white";
  return blank ? "bg-[#E9EEF5]" : "bg-white text-ink shadow-[0_1px_2px_rgba(10,22,40,0.08)]";
}

function FlapTile({
  ch,
  delay,
  variant,
  dims,
  reduced,
}: {
  ch: string;
  delay: number;
  variant: Variant;
  dims: string;
  reduced: boolean;
}) {
  const [cur, setCur] = useState(ch); // character the tile is flipping to / showing
  const [prev, setPrev] = useState(ch); // character being covered
  const [flip, setFlip] = useState(0); // increments per flip to restart the CSS animation
  const curRef = useRef(ch);

  useEffect(() => {
    if (ch === curRef.current) return;
    if (reduced || ch === " ") {
      // reduced motion, or the slot goes empty: switch without folding
      curRef.current = ch;
      setPrev(ch);
      setCur(ch);
      setFlip(0);
      return;
    }
    const timers = drumPath(curRef.current, ch).map((c, k) =>
      window.setTimeout(() => {
        setPrev(curRef.current);
        curRef.current = c;
        setCur(c);
        setFlip((n) => n + 1);
      }, delay + k * STEP_MS),
    );
    return () => timers.forEach((t) => window.clearTimeout(t));
  }, [ch, delay, reduced]);

  const glyph = (c: string) => (c === " " ? "" : c);

  return (
    <span className={`flap ${dims} ${tileLook(variant, cur)}`}>
      {/* static halves: new top, old bottom (covered by the falling flap) */}
      <span className="flap-half flap-top">
        <span className="flap-glyph">{glyph(cur)}</span>
      </span>
      <span className="flap-half flap-bottom">
        <span className="flap-glyph">{glyph(flip ? prev : cur)}</span>
      </span>
      {flip > 0 && (
        <>
          <span key={`t${flip}`} className="flap-half flap-top flap-fold-top">
            <span className="flap-glyph">{glyph(prev)}</span>
          </span>
          <span key={`b${flip}`} className="flap-half flap-bottom flap-fold-bottom">
            <span className="flap-glyph">{glyph(cur)}</span>
          </span>
        </>
      )}
    </span>
  );
}

export default function SplitFlap({
  text,
  length,
  variant = "city",
  align = "left",
  size = "md",
  startDelay = 0,
}: {
  text: string;
  length: number;
  variant?: Variant;
  align?: "left" | "right";
  size?: "sm" | "md";
  /** extra delay before this row starts flipping (ms) */
  startDelay?: number;
}) {
  const reduced = !!useReducedMotion();
  const target = (align === "right" ? text.padStart(length) : text.padEnd(length)).slice(0, length);

  const dims =
    size === "sm"
      ? "w-[20px] h-[30px] text-[16px] sm:w-[26px] sm:h-[36px] sm:text-[20px]"
      : "w-[19px] h-[28px] text-[15px] sm:w-[28px] sm:h-[38px] sm:text-[21px] lg:w-[34px] lg:h-[46px] lg:text-[26px]";

  return (
    <div className="flex gap-[2px] sm:gap-1" aria-hidden="true">
      {target.split("").map((ch, i) => (
        <FlapTile
          key={i}
          ch={ch}
          delay={startDelay + i * STAGGER_MS}
          variant={variant}
          dims={dims}
          reduced={reduced}
        />
      ))}
    </div>
  );
}
