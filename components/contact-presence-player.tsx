"use client";

import { Pause, Play, SkipBack, SkipForward } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { musicPlayer } from "@/lib/site-data";

const { tracks } = musicPlayer;

const lastTrackKey = "rudeus.lastTrack";

function rememberTrack(index: number) {
  try {
    localStorage.setItem(lastTrackKey, tracks[index].file);
  } catch {
    // Playback is still available when storage is disabled.
  }
}

function startingTrack() {
  let previous: string | null = null;
  try {
    previous = localStorage.getItem(lastTrackKey);
  } catch {
    // Use the whole playlist for visitors without storage.
  }
  const choices = tracks.filter(track => track.file !== previous);
  if (!choices.length) return 0;
  return tracks.indexOf(choices[Math.floor(Math.random() * choices.length)]);
}

function clock(seconds: number) {
  return Math.floor(seconds / 60) + ":" + String(Math.floor(seconds % 60)).padStart(2, "0");
}

export function ContactPresencePlayer() {
  const host = useRef<HTMLDivElement>(null);
  const audio = useRef<HTMLAudioElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const graph = useRef<{ context: AudioContext; analyser: AnalyserNode } | null>(null);
  const selected = useRef<number | null>(null);
  const resumeOnView = useRef(true);
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [elapsed, setElapsed] = useState(0);
  const [duration, setDuration] = useState(0);
  const [error, setError] = useState(false);
  const track = tracks[index];

  useEffect(() => {
    const player = audio.current;
    if (!player || !host.current) return;
    if (selected.current === null) {
      const first = startingTrack();
      selected.current = first;
      player.src = tracks[first].file;
      rememberTrack(first);
    }
    player.volume = musicPlayer.autoplayVolume;
    // Cached metadata can arrive before React attaches media event handlers.
    const syncDuration = () => {
      setDuration(Number.isFinite(player.duration) ? player.duration : 0);
    };
    player.addEventListener("durationchange", syncDuration);
    player.addEventListener("loadedmetadata", syncDuration);
    const initialSync = requestAnimationFrame(() => {
      setIndex(selected.current ?? 0);
      syncDuration();
    });
    // Warm up the duration and seek bar just before the deck scrolls into view.
    const warmup = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      warmup.disconnect();
      if (player.readyState === 0 && player.paused) player.preload = "metadata";
    }, { rootMargin: "280px 0px" });
    warmup.observe(host.current);
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) player.pause();
      else if (resumeOnView.current) {
        // A browser may require a tap before allowing sound.
        void player.play().catch(() => {});
      }
    });
    observer.observe(host.current);
    return () => {
      cancelAnimationFrame(initialSync);
      player.removeEventListener("durationchange", syncDuration);
      player.removeEventListener("loadedmetadata", syncDuration);
      warmup.disconnect();
      observer.disconnect();
      player.pause();
      if (graph.current) void graph.current.context.close();
      graph.current = null;
    };
  }, []);

  function connectAnalyser() {
    const player = audio.current;
    if (!player || !window.AudioContext) return;
    if (!graph.current) {
      const context = new AudioContext();
      const analyser = context.createAnalyser();
      analyser.fftSize = 1024;
      analyser.smoothingTimeConstant = 0.78;
      context.createMediaElementSource(player).connect(analyser);
      analyser.connect(context.destination);
      graph.current = { context, analyser };
    }
    void graph.current.context.resume().catch(() => {});
  }

  useEffect(() => {
    const surface = canvas.current;
    const ctx = surface?.getContext("2d");
    const player = audio.current;
    if (!surface || !ctx || !player) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const bins = new Uint8Array(512);
    let frame = 0;

    const draw = () => {
      const width = surface.clientWidth;
      const height = surface.clientHeight;
      const scale = Math.min(window.devicePixelRatio || 1, 2);
      if (surface.width !== Math.round(width * scale) || surface.height !== Math.round(height * scale)) {
        surface.width = Math.round(width * scale);
        surface.height = Math.round(height * scale);
      }
      ctx.setTransform(scale, 0, 0, scale, 0, 0);
      ctx.clearRect(0, 0, width, height);
      const live = playing && !reduced.matches;
      const progress = player.currentTime / (player.duration || 1);
      const count = Math.max(1, Math.floor(width / 4));
      const phase = index * 2 + (live ? player.currentTime * 2.5 : 0);
      if (live) graph.current?.analyser.getByteFrequencyData(bins);
      for (let i = 0; i < count; i++) {
        const x = (i + 0.5) / count;
        const envelope = Math.abs(Math.sin(x * 11 + phase) * Math.cos(x * 19 - phase * 0.6));
        const detail = Math.abs(Math.sin(i * 17.3 + index));
        const energy = bins[Math.floor(2 + 230 * Math.pow(Math.abs(2 * x - 1), 2))] / 255;
        const amplitude = Math.min(1, .1 + envelope * (.2 + detail * .45) + energy * .45);
        const half = Math.round(amplitude * (height / 2 - 1));
        ctx.fillStyle = x <= progress ? "#9affcb" : "rgba(178,214,202,.55)";
        ctx.fillRect(Math.round(x * width) - 1, height / 2 - half, 2, half * 2);
      }
    };
    const syncProgress = () => {
      if (!playing || reduced.matches) draw();
    };
    const animate = () => {
      draw();
      if (playing && !reduced.matches) frame = requestAnimationFrame(animate);
    };
    const restart = () => {
      cancelAnimationFrame(frame);
      animate();
    };
    const resize = new ResizeObserver(draw);
    resize.observe(surface);
    reduced.addEventListener("change", restart);
    player.addEventListener("timeupdate", syncProgress);
    animate();
    return () => {
      cancelAnimationFrame(frame);
      resize.disconnect();
      reduced.removeEventListener("change", restart);
      player.removeEventListener("timeupdate", syncProgress);
    };
  }, [index, playing]);

  function play() {
    const player = audio.current;
    if (!player) return;
    setError(false);
    resumeOnView.current = true;
    void player.play().catch(reason => {
      if (reason.name !== "AbortError") setError(true);
    });
    connectAnalyser();
  }

  function changeTrack(direction: number) {
    const player = audio.current;
    if (!player) return;
    const next = ((selected.current ?? index) + direction + tracks.length) % tracks.length;
    selected.current = next;
    rememberTrack(next);
    setIndex(next);
    setDuration(0);
    setElapsed(0);
    player.src = tracks[next].file;
    play();
  }

  if (!track) return null;

  return (
    <div ref={host} className="music-deck" role="group" aria-label="Music player">
      <audio ref={audio} preload="none" playsInline
        onPlay={() => { setPlaying(true); setError(false); }}
        onPlaying={() => {
          if (!graph.current && navigator.userActivation?.hasBeenActive) connectAnalyser();
        }}
        onPause={() => setPlaying(false)}
        onError={() => setError(true)}
        onEnded={() => changeTrack(1)}
        onTimeUpdate={event => setElapsed(event.currentTarget.currentTime)}
      />
      <div className="flex items-center justify-between gap-1">
        <div className="min-w-0" aria-live="polite">
          <p className="text-xs font-semibold leading-4 sm:text-[13px]">{track.title}</p>
          <p className="truncate text-[11px] leading-4 text-muted">
            {error ? "Playback failed · Retry" : track.artist.replace(/^-/, "")}
          </p>
        </div>
        <div className="flex shrink-0">
          <button aria-label="Previous track" onClick={() => changeTrack(-1)}><SkipBack size={15} /></button>
          <button aria-label={playing ? "Pause audio" : "Play audio"} onClick={() => {
            if (!audio.current?.paused) {
              resumeOnView.current = false;
              audio.current?.pause();
            } else play();
          }}>
            <span className="grid size-8 place-items-center rounded-full bg-[var(--mint)] text-black">
              {playing ? <Pause size={14} fill="currentColor" /> : <Play size={14} fill="currentColor" />}
            </span>
          </button>
          <button aria-label="Next track" onClick={() => changeTrack(1)}><SkipForward size={15} /></button>
        </div>
      </div>
      <div className="flex items-center gap-2 text-[11px] tabular-nums text-muted">
        <span>{clock(elapsed)}</span>
        <div className="music-timeline">
          <canvas ref={canvas} aria-hidden="true" />
          <input type="range" aria-label="Seek track" min={0} max={duration || 1} step={1}
            disabled={!duration} value={Math.min(elapsed, duration)}
            aria-valuetext={clock(elapsed) + " of " + clock(duration)}
            onChange={event => {
              const seconds = event.currentTarget.valueAsNumber;
              if (audio.current) audio.current.currentTime = seconds;
              setElapsed(seconds);
            }} />
        </div>
        <span>{clock(duration)}</span>
      </div>
    </div>
  );
}
