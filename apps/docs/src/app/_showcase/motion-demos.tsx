"use client";
import * as React from "react";

type Tile = { name: string; duration: string; ease: string; use: string };

const tiles: Tile[] = [
  { name: "motion-fast", duration: "motion-fast", ease: "motion-ease", use: "hover, press feedback" },
  { name: "motion-base", duration: "motion-base", ease: "motion-ease", use: "fields, toggles" },
  { name: "motion-moderate", duration: "motion-moderate", ease: "motion-ease-out", use: "tabs, tooltips" },
  { name: "motion-slow", duration: "motion-slow", ease: "motion-ease-out", use: "drawers, accordions" },
  { name: "motion-slower", duration: "motion-slower", ease: "motion-ease-emphasized", use: "sheets, dialogs" },
  { name: "motion-feedback", duration: "motion-feedback", ease: "motion-ease", use: "minimum loading feedback" },
  { name: "motion-enter", duration: "motion-enter", ease: "motion-ease-emphasized", use: "popup entrance" },
  { name: "motion-exit", duration: "motion-exit", ease: "motion-ease-in", use: "popup dismissal" },
  { name: "motion-spring", duration: "motion-moderate", ease: "motion-spring", use: "playful confirmation" },
];

const durations = ["0", "50", "100", "150", "200", "250", "300", "350", "400", "500"].map((n) => `motion-duration-${n}`);
const eases = ["motion-ease", "motion-ease-in", "motion-ease-out", "motion-ease-in-out", "motion-ease-emphasized", "motion-linear"];
const recipes: [string, string, string][] = [
  ["press", "active:scale-95", "Press: scales to .95 over 100 ms"],
  ["field-focus", "hover:shadow-input-focus", "Field: ring + glow on focus"],
  ["popup", "hover:-translate-y-1", "Popup: fade + 4 px rise, 200 ms"],
  ["drawer", "hover:translate-x-1", "Drawer: 16 px slide-in, 200 ms"],
  ["switch-thumb", "hover:bg-highlight", "Switch: thumb slides 100 ms"],
  ["shimmer", "bg-fill", "Skeleton: 1.6 s shimmer"],
];

function MotionTile({ tile }: { tile: Tile }) {
  const [playing, setPlaying] = React.useState(false);
  const [travel, setTravel] = React.useState(112);
  const probe = React.useRef<HTMLDivElement>(null);
  const track = React.useRef<HTMLDivElement>(null);
  const [measured, setMeasured] = React.useState("");
  React.useEffect(() => {
    const el = probe.current;
    if (!el) return;
    const cs = getComputedStyle(el);
    setMeasured(`${cs.transitionDuration} · ${tile.ease}`);
  }, [tile.ease]);
  const play = () => {
    if (playing) return;
    const el = probe.current;
    const width = track.current?.clientWidth ?? 160;
    const dot = el?.offsetWidth ?? 24;
    // travel the whole track: from left 4px to 4px from the right edge
    setTravel(Math.max(0, width - dot - 8));
    setPlaying(true);
    const ms = el ? parseFloat(getComputedStyle(el).transitionDuration) * 1000 : 200;
    window.setTimeout(() => setPlaying(false), ms + 120);
  };
  return (
    <div className="flex flex-col gap-2 rounded-lg border border-border-secondary bg-surface-card p-3">
      <div className="flex items-center justify-between gap-2">
        <span className="font-mono text-[11px] text-content-secondary">{tile.name}</span>
        <span className="font-mono text-[11px] text-content-tertiary">{measured || `--${tile.duration}`}</span>
      </div>
      <div ref={track} className="relative h-8 overflow-hidden rounded-md bg-surface-subtle">
        <div
          ref={probe}
          className="absolute left-1 top-1 size-6 rounded-full bg-accent"
          style={{
            transform: playing ? `translateX(${travel}px)` : "translateX(0px)",
            transitionProperty: "transform",
            transitionDuration: `var(--${tile.duration})`,
            transitionTimingFunction: `var(--${tile.ease})`,
          }}
        />
      </div>
      <div className="flex items-center justify-between gap-2">
        <span className="text-body-sm text-content-tertiary">{tile.use}</span>
        <button type="button" onClick={play} className="h-6 cursor-pointer rounded-pill bg-fill px-2.5 text-button-sm text-content-primary hover:bg-fill-hover">
          Play
        </button>
      </div>
    </div>
  );
}

/** Geist-style motion showcase: one tile per semantic duration + easing, Play runs once, values measured from the element. */
export function MotionDemos() {
  return (
    <div className="flex flex-col gap-8">
      <div className="flex flex-col gap-1">
        <h3 className="text-heading-lg text-content-primary">Durations & easing</h3>
        <p className="max-w-2xl text-body-md text-content-secondary">One tile per semantic motion token, paired with the easing its intent uses. Press Play; nothing loops. Values are read from the rendered element.</p>
      </div>
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {tiles.map((t) => <MotionTile key={t.name} tile={t} />)}
      </div>

      <div className="flex flex-col gap-3">
        <h3 className="text-heading-lg text-content-primary">Primitive durations <span className="text-body-md font-normal text-content-tertiary">— --{durations[0].split("-").slice(0, 2).join("-")}-*</span></h3>
        <div className="flex flex-wrap gap-2">
          {durations.map((d) => (
            <span key={d} className="rounded-pill bg-fill px-2.5 py-1 font-mono text-[11px] text-content-secondary">{d.replace("motion-", "")}</span>
          ))}
        </div>
      </div>

      <div className="flex flex-col gap-3">
        <h3 className="text-heading-lg text-content-primary">Easing tokens</h3>
        <div className="flex flex-wrap gap-2">
          {eases.map((e) => (
            <span key={e} className="rounded-pill bg-fill px-2.5 py-1 font-mono text-[11px] text-content-secondary">{e}</span>
          ))}
        </div>
      </div>

      <div className="flex flex-col gap-3">
        <h3 className="text-heading-lg text-content-primary">Recipes <span className="text-body-md font-normal text-content-tertiary">— motion/motion.css, hover to preview</span></h3>
        <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-3">
          {recipes.map(([name, cls, desc]) => (
            <div key={name} className="flex items-center gap-3 rounded-lg border border-border-secondary bg-surface-card p-4">
              <button type="button" aria-label={`Preview ${name}`} className={`grid size-10 shrink-0 place-items-center rounded-md outline-none transition-transform ${cls}`} style={{ transitionDuration: "var(--motion-base)", transitionTimingFunction: "var(--motion-ease)" }}>
                <span className="size-3 rounded-full bg-accent" />
              </button>
              <div className="flex flex-col">
                <span className="font-mono text-[11px] text-content-tertiary">{name}</span>
                <span className="text-body-md text-content-secondary">{desc}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
