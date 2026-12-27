import { useState, type ReactNode } from "react";
import { useReducedMotion } from "framer-motion";
import { Orbit as OrbitIcon, LayoutGrid } from "lucide-react";
import Gallery from "./Gallery";
import Orbit from "./Orbit";
import events from "./content/events.json";

const albums = events.filter((event) => event.photos.length);
const order = [9, 4, 8, 2, 10, 7, 3, 11, 1, 13, 6, 12, 5];
const all = [...new Set(albums.flatMap((event) => event.photos))].sort(
  (a, b) =>
    (order.indexOf(a) < 0 ? Infinity : order.indexOf(a)) -
    (order.indexOf(b) < 0 ? Infinity : order.indexOf(b)),
);

export default function PhotoGallery({ children }: { children: ReactNode }) {
  const [filter, setFilter] = useState("");
  const [grid, setGrid] = useState(false);
  const [fallback, setFallback] = useState(false);
  const reduced = useReducedMotion();
  const arc = !grid && !reduced && !fallback;
  const [orbit, setOrbit] = useState(false);
  const list = albums.find((e) => e.id === filter)?.photos ?? all;
  function toggle() {
    document.getElementById("photos")?.scrollIntoView({ behavior: "instant" });
    setOrbit((v) => !v);
  }
  if (orbit)
    return (
      <div className="scene">
        {children}
        <button className="back-wall filter" onClick={toggle}>
          <LayoutGrid size={16} />
          Back to gallery
        </button>
        <Orbit />
      </div>
    );
  return (
    <div className={arc ? "wall-wrap arc-mode" : "wall-wrap wrap"}>
      <div className={arc ? "wrap" : ""}>
        <div className="wall-head">
          <h2>
            Community <em>gallery</em>
          </h2>
          <div className="view-options">
            {!fallback && !reduced && (
              <button className="orbit-entry" onClick={() => setGrid(!grid)}>
                <LayoutGrid size={17} />
                {grid ? "Arc view" : "Grid view"}
              </button>
            )}
            <button className="orbit-entry" onClick={toggle}>
              <OrbitIcon size={19} />
              Orbit view
            </button>
          </div>
        </div>
        <div className="wall-tools">
          <div role="group" aria-label="Filter gallery">
            {[{ id: "", title: "All photos" }, ...albums].map((e) => (
              <button
                key={e.id}
                aria-pressed={filter === e.id}
                className="filter"
                onClick={() => setFilter(e.id)}
              >
                {e.title}
              </button>
            ))}
          </div>
          <span aria-live="polite">
            {String(list.length).padStart(2, "0")} photos
          </span>
        </div>
      </div>
      <Gallery
        ids={list}
        mosaic
        arc={arc}
        onUnavailable={() => setFallback(true)}
      />
    </div>
  );
}
