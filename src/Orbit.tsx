import PhotoRing from "./Ring";
import { useRef, useState, useEffect } from "react";
import { motion, useReducedMotion, AnimatePresence } from "framer-motion";
import {
  ArrowDown,
  Pause,
  Play,
  ArrowLeft,
  ArrowRight,
  Orbit as Ring,
  Layers,
  LayoutGrid,
  X,
  ArrowUpRight,
} from "lucide-react";
import events from "./content/events.json";
import photos from "./content/photos.json";

const views = ["Ring", "Stack", "Grid"];
const icons = [Ring, Layers, LayoutGrid];
const frames = [2, 4, 9, 8, 5, 12, 3, 10, 7, 1, 13, 6, 11];
function point(slot: number, view: number, small: boolean) {
  if (view === 2) {
    const cols = small ? 3 : 5;
    const row = Math.floor(slot / cols);
    return [
      50 +
        ((slot % cols) - (Math.min(cols, 13 - row * cols) - 1) / 2) *
          (small ? 31 : 18),
      small ? 12 + row * 19 : 20 + row * 30,
      0,
      small ? 0.84 : 1,
    ];
  }
  return [
    small ? 50 : 68,
    small ? 63 : 50,
    slot === 0 ? -3 : slot % 2 ? slot * 3 : -slot * 3,
    small ? 1.95 : 2.15,
  ];
}
export default function Orbit() {
  const [paused, pause] = useState(false);
  const [view, choose] = useState(0);
  const [offset, rotate] = useState(0);
  const [selected, select] = useState(0);
  const [small, resize] = useState(false);
  const reduce = useReducedMotion();
  const viewer = useRef<HTMLDialogElement>(null);
  const drag = useRef(0);
  useEffect(() => {
    const mq = window.matchMedia("(max-width: 760px), (max-aspect-ratio: 1/1)");
    const change = () => resize(mq.matches);
    change();
    mq.addEventListener("change", change);
    return () => mq.removeEventListener("change", change);
  }, []);
  const total = frames.length;
  const step = (dir: number) =>
    viewer.current?.open
      ? select((v) => (v + dir + total) % total)
      : rotate((v) => (v + dir + total) % total);
  const event = events.find((e) => e.photos.includes(frames[selected]))!;
  const controls = (
    <>
      <button
        className="circle"
        aria-label="Previous photo"
        onClick={() => step(-1)}
      >
        <ArrowLeft />
      </button>
      <button
        className="circle"
        aria-label="Next photo"
        onClick={() => step(1)}
      >
        <ArrowRight />
      </button>
    </>
  );
  return (
    <div
      className={"orbit view" + view}
      onKeyDown={(e) => {
        if (e.key === "ArrowRight") step(1);
        if (e.key === "ArrowLeft") step(-1);
      }}
    >
      <div
        className="stage"
        onPointerDown={(e) => (drag.current = e.clientX)}
        onPointerUp={(e) => {
          if (!view || e.pointerType === "touch") return;
          const delta = e.clientX - drag.current;
          if (Math.abs(delta) > 45) step(delta < 0 ? 1 : -1);
        }}
        onTouchStart={(e) => (drag.current = e.touches[0].clientX)}
        onTouchEnd={(e) => {
          if (!view) return;
          const delta = e.changedTouches[0].clientX - drag.current;
          if (Math.abs(delta) > 45) {
            step(delta < 0 ? 1 : -1);
            drag.current = e.changedTouches[0].clientX;
          }
        }}
      >
        <AnimatePresence initial={false}>
          {view !== 2 && (
            <motion.div
              key={view}
              className="identity"
              initial={reduce ? false : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: reduce ? 0 : 0.5 }}
            >
              <h2>
                In
                <br />
                <em>orbit</em>
              </h2>
              {view === 0 ? (
                <p>
                  Community photos
                  <br />
                  Drag to rotate.
                </p>
              ) : (
                <p>
                  {events.find((e) => e.photos.includes(frames[offset]))?.title}{" "}
                  &nbsp; / &nbsp; {String(offset + 1).padStart(2, "0")}
                </p>
              )}
            </motion.div>
          )}
        </AnimatePresence>
        {view === 0 ? (
          <PhotoRing
            frames={frames}
            offset={offset}
            paused={paused}
            open={(i) => {
              select(i);
              viewer.current?.showModal();
            }}
          />
        ) : (
          frames.map((id, i) => {
            const slot = (i - offset + total) % total;
            const [left, top, angle, scale] = point(slot, view, small);
            const show = view === 2 || slot < 5;
            const hidden = !show || (view === 1 && slot !== 0);
            return (
              <motion.button
                key={id}
                className="frame"
                aria-hidden={hidden}
                tabIndex={hidden ? -1 : 0}
                style={{
                  zIndex: total - slot,
                  pointerEvents: hidden ? "none" : "auto",
                }}
                initial={false}
                animate={{
                  left: left + "%",
                  top: top + "%",
                  rotate: angle,
                  scale: show ? scale : 0,
                  opacity: show ? 1 : 0,
                  x: "-50%",
                  y: "-50%",
                }}
                whileHover={
                  reduce
                    ? undefined
                    : { rotate: 0, scale: scale * 1.12, zIndex: 20 }
                }
                transition={
                  reduce
                    ? { duration: 0 }
                    : { type: "spring", stiffness: 125, damping: 21 }
                }
                onClick={(e) => {
                  if (e.detail && Math.abs(e.clientX - drag.current) > 45)
                    return;
                  select(i);
                  viewer.current?.showModal();
                }}
              >
                <img
                  draggable="false"
                  src={"/photos/" + id + ".jpg"}
                  alt={photos[id]}
                />
                <span>
                  View <ArrowUpRight size={14} />
                </span>
              </motion.button>
            );
          })
        )}
      </div>
      <div className="dock">
        <div className="transport flex gap-2">
          {controls}
          {view === 0 && !reduce && (
            <button
              className="circle"
              aria-label={paused ? "Resume rotation" : "Pause rotation"}
              onClick={() => pause(!paused)}
            >
              {paused ? <Play /> : <Pause />}
            </button>
          )}
        </div>
        <div className="switch">
          {views.map((name, i) => {
            const Icon = icons[i];
            return (
              <button
                key={name}
                aria-pressed={view === i}
                onClick={() => {
                  if (view === 0 && i !== 0)
                    document
                      .getElementById("photos")
                      ?.scrollIntoView({ behavior: "instant" });
                  choose(i);
                }}
              >
                {view === i && (
                  <motion.span
                    layoutId="mode"
                    transition={{ duration: reduce ? 0 : 0.3 }}
                  />
                )}
                <Icon size={16} />
                {name}
              </button>
            );
          })}
        </div>
        <a
          href="#people"
          aria-label="Explore community"
          onClick={(e) => {
            if (view !== 0 || reduce) return;
            const home = document.getElementById("photos")!;
            const top =
              scrollY +
              home.getBoundingClientRect().top -
              document.querySelector("header")!.offsetHeight;
            const distance =
              home.offsetHeight -
              home.querySelector<HTMLElement>(".scene")!.offsetHeight;
            if (scrollY < top + distance * 0.45) {
              e.preventDefault();
              window.scrollTo({
                top: top + distance * 0.87,
                behavior: "smooth",
              });
            }
          }}
        >
          {view === 0 && !reduce ? (
            <>
              <span className="cue">Scroll to spiral</span>
              <span className="explore">Explore</span>
            </>
          ) : (
            "Explore"
          )}{" "}
          <ArrowDown size={17} />
        </a>
      </div>
      <dialog className="viewer" ref={viewer} aria-label="Photo viewer">
        <button
          className="circle close"
          onClick={() => viewer.current?.close()}
          aria-label="Close"
        >
          <X />
        </button>
        <img
          src={"/photos/" + frames[selected] + ".jpg"}
          alt={photos[frames[selected]]}
          onTouchStart={(e) => (drag.current = e.touches[0].clientX)}
          onTouchEnd={(e) => {
            const dx = e.changedTouches[0].clientX - drag.current;
            if (Math.abs(dx) > 45) step(dx < 0 ? 1 : -1);
          }}
        />
        <div className="controls">{controls}</div>
        <a href={"/events/" + event.id + "/"}>{event.title} ↗</a>
      </dialog>
    </div>
  );
}
