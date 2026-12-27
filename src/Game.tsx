import { useState } from "react";
import { RotateCcw, Undo2 } from "lucide-react";

const levels = [
  {
    points: [
      [15, 70],
      [38, 23],
      [62, 72],
      [85, 28],
    ],
    edges: ["01", "12", "02", "23"],
  },
  {
    points: [
      [14, 50],
      [32, 16],
      [50, 50],
      [68, 84],
      [86, 50],
      [68, 16],
      [32, 84],
    ],
    edges: ["01", "12", "23", "34", "45", "25", "26", "06"],
  },
  {
    points: [
      [20, 82],
      [20, 38],
      [50, 12],
      [80, 38],
      [80, 82],
    ],
    edges: ["01", "12", "23", "34", "04", "13", "03", "14"],
  },
];
export default function Game() {
  const [level, select] = useState(0);
  const [trail, set] = useState<number[]>([]);
  const [error, warn] = useState("");
  const { points, edges } = levels[level];
  const current = trail.at(-1);
  const key = (a: number, b: number) => [a, b].sort().join("");
  const used = trail.slice(1).map((n, i) => key(n, trail[i]));
  const won = used.length === edges.length;
  const stuck =
    !won &&
    current !== undefined &&
    !edges.some((e) => e.includes(String(current)) && !used.includes(e));
  function update(next: number[]) {
    set(next);
    warn("");
  }
  function tap(n: number) {
    if (current !== undefined) {
      const edge = key(current, n);
      if (!edges.includes(edge)) return warn("Choose a connected star.");
      if (used.includes(edge)) return warn("You’ve traced that line already.");
    }
    update([...trail, n]);
  }
  return (
    <div className="game">
      <div className="flex justify-between label">
        <span>Level 0{level + 1} / 03</span>
        <span>
          {used.length} of {edges.length} lines
        </span>
      </div>
      <div className="board">
        <svg aria-hidden viewBox="0 0 100 100" preserveAspectRatio="none">
          {edges.map((e) => {
            const index = used.indexOf(e);
            const [a, b] =
              index < 0
                ? e.split("").map((n) => points[+n])
                : [points[trail[index]], points[trail[index + 1]]];
            return (
              <line
                key={e + String(index)}
                className={index < 0 ? "" : "draw"}
                pathLength={1}
                x1={a[0]}
                y1={a[1]}
                x2={b[0]}
                y2={b[1]}
                stroke={used.includes(e) ? "#bac3ff" : "#536485"}
                strokeWidth="2"
                vectorEffect="non-scaling-stroke"
              />
            );
          })}
        </svg>
        {points.map(([x, y], i) => (
          <button
            key={i}
            disabled={won}
            aria-label={"Star " + (i + 1)}
            aria-pressed={current === i}
            className={trail.includes(i) ? "lit" : ""}
            style={{ left: x + "%", top: y + "%" }}
            onClick={() => tap(i)}
          >
            ✦
          </button>
        ))}
      </div>
      <div className="text-center" aria-live="polite">
        {won ? (
          <button
            className="pill"
            onClick={() => {
              select((level + 1) % levels.length);
              update([]);
            }}
          >
            {level === 2 ? "All solved! Play again" : "Solved! Next level →"}
          </button>
        ) : (
          <>
            <p>
              {stuck
                ? "Dead end. Undo a move or try another start."
                : error ||
                  (trail.length
                    ? "Pick the next star."
                    : "Pick any star to start.")}
            </p>
            <div className="flex gap-6 justify-center mt-4">
              <button
                disabled={!trail.length}
                onClick={() => update(trail.slice(0, -1))}
              >
                <Undo2 size={16} /> Undo
              </button>
              <button onClick={() => update([])}>
                <RotateCcw size={16} /> Restart
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
