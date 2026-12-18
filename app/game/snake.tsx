"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { ArrowDown, ArrowLeft, ArrowRight, ArrowUp, Pause, Play, RotateCcw, Trophy } from "lucide-react";
import { advance, bonus, cols, initial, rows, steps, type Direction } from "./engine";
import styles from "./snake.module.css";

const keys: Record<string, Direction> = {
  ArrowUp: "up", ArrowRight: "right", ArrowDown: "down", ArrowLeft: "left",
  w: "up", d: "right", s: "down", a: "left",
};
const arrows = { left: ArrowLeft, up: ArrowUp, down: ArrowDown, right: ArrowRight };
const recordKey = "rudeus.circuit-snake.best";
const digits = (n: number) => String(n).padStart(4, "0");

const reactions = [
  { file: "waterworks", caption: "I was attached to that tail." },
  { file: "dizzy", caption: "Who moved the wall?" },
  { file: "toast", caption: "My last brain cell." },
];

function CrashReaction({ index }: { index: number }) {
  const { file, caption } = reactions[index];
  return (
    <div className={styles.reaction}>
      <Image unoptimized loading="eager" src={`/reactions/${file}.gif`} alt="" width={144} height={120} />
      <span>{caption}</span>
    </div>
  );
}

export function Snake() {
  const [game, setGame] = useState(initial);
  const [reaction, setReaction] = useState(-1);
  const [best, setBest] = useState(0);
  const turns = useRef<Direction[]>([]);
  const touch = useRef<[number, number] | null>(null);
  const { phase, body, direction, score, food } = game;
  const running = phase === "running";
  const ended = phase === "over" || phase === "won";
  const level = 1 + Math.floor((body.length - 5) / 4);
  const speed = Math.max(85, 190 - (level - 1) * 12);

  useEffect(() => {
    let saved = 0;
    try {
      saved = Number(localStorage.getItem(recordKey)) || 0;
      if (score > saved) localStorage.setItem(recordKey, String(score));
    } catch { /* Storage may be unavailable in private browsing. */ }
    const id = requestAnimationFrame(() => setBest(old => Math.max(old, saved, score)));
    return () => cancelAnimationFrame(id);
  }, [score]);

  const chooseReaction = useCallback(() => {
    const roll = Math.random();
    setReaction(last => {
      if (last < 0) return Math.floor(roll * reactions.length);
      return (last + 1 + Math.floor(roll * (reactions.length - 1))) % reactions.length;
    });
  }, []);

  const toggle = useCallback(() => {
    if (phase === "ready" || ended) chooseReaction();
    turns.current = [];
    setGame(old => {
      if (old.phase === "over" || old.phase === "won") return { ...initial(), phase: "running" };
      return { ...old, phase: old.phase === "running" ? "paused" : "running" };
    });
  }, [phase, ended, chooseReaction]);

  const turn = useCallback((next: Direction) => {
    if (phase !== "running" && phase !== "ready") return;
    const queue = turns.current;
    const last = queue.at(-1) ?? direction;
    if (steps[last] === -steps[next]) return;
    if (queue.length < 2 && next !== last) queue.push(next);
    if (phase === "ready") {
      chooseReaction();
      setGame(old => ({ ...old, phase: "running" }));
    }
  }, [direction, phase, chooseReaction]);

  useEffect(() => {
    function keydown(event: KeyboardEvent) {
      if (event.ctrlKey || event.metaKey || event.altKey) return;
      const key = event.key.length === 1 ? event.key.toLowerCase() : event.key;
      if (Object.hasOwn(keys, key)) {
        event.preventDefault();
        if (!event.repeat) turn(keys[key]);
      } else if (key === " " || key === "p") {
        if (key === " " && event.target instanceof HTMLButtonElement) return;
        event.preventDefault();
        if (!event.repeat) toggle();
      }
    }
    function pause() {
      turns.current = [];
      setGame(old => old.phase === "running" ? { ...old, phase: "paused" } : old);
    }
    window.addEventListener("keydown", keydown);
    window.addEventListener("blur", pause);
    document.addEventListener("visibilitychange", pause);
    return () => {
      window.removeEventListener("keydown", keydown);
      window.removeEventListener("blur", pause);
      document.removeEventListener("visibilitychange", pause);
    };
  }, [toggle, turn]);

  useEffect(() => {
    if (!running) return;
    const timer = window.setInterval(() => {
      const next = turns.current.shift();
      const random = Math.random();
      setGame(old => advance(old, next ?? old.direction, random));
    }, speed);
    return () => window.clearInterval(timer);
  }, [running, speed]);

  const label = running ? "Pause" : ended ? "Play again" : phase === "paused" ? "Resume" : "Start";
  const Action = running ? Pause : ended ? RotateCcw : Play;
  return (
    <section className={styles.arcade} aria-label="Circuit Snake">
      <div className="flex items-center justify-between gap-2">
        <h1 className="font-display text-[clamp(.8rem,4vw,1.6rem)] leading-relaxed">Circuit <span className="text-[var(--mint)]">Snake</span></h1>
        <button className={styles.action} onClick={toggle}><Action size={14} />{label}</button>
      </div>
      <div className={styles.stats}>
        <span>Score <b>{digits(score)}</b></span>
        <span>Level <b>{level}</b></span>
        <span><Trophy size={13} /> Best <b>{digits(Math.max(best, score))}</b></span>
      </div>
      <div className={styles.board}
        onTouchStart={e => { touch.current = [e.touches[0].clientX, e.touches[0].clientY]; }}
        onTouchMove={e => {
          if (!touch.current) return;
          const { clientX: x, clientY: y } = e.touches[0];
          const dx = x - touch.current[0], dy = y - touch.current[1];
          if (Math.max(Math.abs(dx), Math.abs(dy)) < 14) return;
          turn(Math.abs(dx) > Math.abs(dy) ? (dx > 0 ? "right" : "left") : (dy > 0 ? "down" : "up"));
          touch.current = [x, y];
        }}
        onTouchEnd={() => { touch.current = null; }}>
        <svg viewBox={`0 0 ${cols * 16} ${rows * 16}`} aria-hidden="true">
          <defs>
            <pattern id="grid" width="16" height="16" patternUnits="userSpaceOnUse">
              <path d="M16 0H0V16" fill="none" stroke="#9affcb" strokeOpacity=".12" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid)" />
          {food >= 0 && <g transform={`translate(${food % cols * 16} ${Math.floor(food / cols) * 16})`}>
            <g className={styles.pickup} fill={bonus(game) ? "#ffd666" : "#ff768e"}>
              <path d="M6 1h4v3h3v3h2v4h-3v3H4v-3H1V7h2V4h3z" />
              <path d="M5 5h3v3H5z" fill="white" />
            </g>
          </g>}
          {body.map((cell, i) => (
            <g key={cell} transform={`translate(${cell % cols * 16} ${Math.floor(cell / cols) * 16})`}>
              <rect x="1" y="1" width="14" height="14" rx="2" fill={i ? "#77f9b9" : "#cdffe4"} opacity={1 - i / body.length * .6} />
              {!i && <path transform={`rotate(${{right:0,down:90,left:180,up:270}[direction]} 8 8)`} d="M9 3h3v3H9zM9 10h3v3H9z" fill="#092919" />}
            </g>
          ))}
        </svg>
        {phase === "over" && <CrashReaction index={reaction} />}
        <div role="status" className={styles.message}>
          {phase === "ready" ? "Ready?" : phase === "paused" ? "Paused" : ended ? phase === "won" ? "Board cleared!" : "Game over" : ""}
        </div>
      </div>
      <div className={styles.controls}>
        {(Object.keys(arrows) as Direction[]).map(dir => {
          const Icon = arrows[dir];
          return <button key={dir} disabled={ended || phase === "paused"} aria-label={`Move ${dir}`} onClick={() => turn(dir)}><Icon size={20} /></button>;
        })}
      </div>
      <p className="text-center text-xs leading-5 text-muted">Use arrows, WASD or swipe. Press P to pause.</p>
      <p className="mt-1 text-center text-xs leading-5 text-muted">Avoid walls and your tail. <span className="text-[#ff91a4]">Pink +10</span> · <span className="text-[#ffd666]">Gold +30</span></p>
    </section>
  );
}

