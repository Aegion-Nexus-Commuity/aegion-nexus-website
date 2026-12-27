import { useEffect, useRef } from "react";
import { ArrowUpRight } from "lucide-react";
import photos from "./content/photos.json";

interface Props {
  frames: number[];
  offset: number;
  paused: boolean;
  open: (index: number) => void;
}

const turn = Math.PI * 2;
const mix = (a: number, b: number, t: number) => a + (b - a) * t;

export default function Ring({ frames, offset, paused, open }: Props) {
  const root = useRef<HTMLDivElement>(null);
  const stopped = useRef(paused);
  const phase = useRef(0);
  const previous = useRef(offset);
  const dragged = useRef(false);
  const drag = useRef<{ start: number; angle: number } | null>(null);
  const target = useRef(0);
  useEffect(() => {
    stopped.current = paused;
  }, [paused]);
  useEffect(() => {
    let delta = offset - previous.current;
    if (Math.abs(delta) > frames.length / 2)
      delta -= Math.sign(delta) * frames.length;
    target.current -= (turn * delta) / frames.length;
    previous.current = offset;
  }, [offset, frames]);
  useEffect(() => {
    const ring = root.current!;
    const stage = ring.parentElement!;
    const home = ring.closest("section")!;
    const scene = home.querySelector<HTMLElement>(".scene")!;
    const heading = stage.querySelector<HTMLElement>(".identity")!;
    const thread = ring.querySelector("path.orbit-line")!;
    const cards = [...ring.querySelectorAll("button")];
    const mq = matchMedia("(prefers-reduced-motion: reduce)");
    let w = 0,
      h = 0,
      depth = 0,
      progress = 0,
      visible = true,
      raf = 0,
      last = 0;
    let hover = -1,
      focus = -1;
    let previousProgress = -1;
    const lifts = cards.map(() => 0);
    function scroll() {
      const distance = home.offsetHeight - scene.offsetHeight;
      const fraction = distance > 0 ? scene.offsetTop / distance : 0;
      const t = Math.max(0, Math.min(1, fraction * 1.2));
      progress = mq.matches ? 0 : t * t * (3 - 2 * t);
      scene.style.setProperty("--progress", String(progress));
      if (mq.matches) draw(0);
    }
    function size() {
      w = ring.clientWidth;
      h = ring.clientHeight;
      depth = Math.max(w * 1.25, h * 1.6);
      ring.style.perspective = depth + "px";
      scroll();
      draw(0);
    }
    function draw(dt: number) {
      const mobile = w < 760 || w < h;
      const p = progress;
      const ease = mq.matches || !dt ? 1 : 1 - Math.exp(-dt * 11);
      if (
        !mq.matches &&
        !stopped.current &&
        hover < 0 &&
        focus < 0 &&
        !drag.current &&
        !document.querySelector("dialog[open]")
      )
        target.current += dt * 0.16;
      if (
        dt &&
        progress === previousProgress &&
        Math.abs(target.current - phase.current) < 0.0001 &&
        lifts.every(
          (l, i) => Math.abs(l - (i === hover || i === focus ? 1 : 0)) < 0.001,
        )
      )
        return;
      previousProgress = progress;
      phase.current = mix(phase.current, target.current, ease);
      const dx = mobile ? 0 : -w * 0.265 * p;
      const dy = mobile ? -h * 0.31 * p : 0;
      heading.style.transform =
        "translate3d(" +
        dx +
        "px," +
        dy +
        "px,0) scale(" +
        (1 - p * (mobile ? 0.34 : 0.08)) +
        ")";
      function position(i: number) {
        // Extend the closed orbit into a widening two-turn helix.
        const u = i / (cards.length - 1);
        const angle =
          phase.current + turn * (i / cards.length + p * (u * 1.17 + 0.42));
        const s = Math.sin(angle),
          c = Math.cos(angle);
        const z = c * depth * mix(0.19, 0.14, p);
        const projection = 1 - z / depth;
        const radius = mix(
          mobile ? 0.404 : 0.399,
          (mobile ? 0.35 : 0.208) * (0.58 + 0.42 * u),
          p,
        );
        const x = w * (s * radius + (mobile ? 0 : 0.19 * p));
        const y =
          h *
          mix(
            (mobile ? 0.365 : 0.35) * c,
            (mobile ? 0.125 : 0) +
              (u - 0.5) * (mobile ? 0.58 : 0.76) +
              0.038 * c,
            p,
          );

        return { x, y, z, s, c, projection };
      }
      if (p > 0) {
        const coordinates = [];
        for (let j = 0; j <= 96; j++) {
          const { x, y } = position((j * (cards.length - 1)) / 96);
          coordinates.push(
            (x + w / 2).toFixed(1) + "," + (y + h / 2).toFixed(1),
          );
        }
        thread.setAttribute("d", "M" + coordinates.join(" L"));
      }
      cards.forEach((card, i) => {
        const { x, y, z, s, c, projection } = position(i);
        const lift = (lifts[i] = mix(
          lifts[i],
          hover === i || focus === i ? 1 : 0,
          ease,
        ));
        const scale = mix(1, mobile ? 0.81 : 0.78, p) * (1 + 0.18 * lift);
        const yaw = s * (mobile ? 46 : 49) * (1 - lift);
        const tilt = -s * mix(13, 8, p) * (1 - lift);
        card.style.transform =
          "translate(-50%,-50%) translate3d(" +
          x * projection +
          "px," +
          y * projection +
          "px," +
          z +
          "px) rotateZ(" +
          tilt +
          "deg) rotateY(" +
          yaw +
          "deg) rotateX(" +
          -9 * c +
          "deg) scale(" +
          scale +
          ")";
        card.style.zIndex = String(Math.round(100 + 80 * c + 200 * lift));
        card.style.opacity = String(Math.min(1, 0.87 + 0.13 * c + 0.3 * lift));
      });
    }
    function tick(now: number) {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      if (visible && !document.hidden) draw(dt);
      raf = requestAnimationFrame(tick);
    }
    const ro = new ResizeObserver(size);
    ro.observe(ring);
    const io = new IntersectionObserver(
      ([entry]) => (visible = entry.isIntersecting),
    );
    io.observe(scene);
    const events = new AbortController();
    const options = { signal: events.signal };
    cards.forEach((card, i) => {
      card.addEventListener(
        "pointerenter",
        (e) => {
          if (e.pointerType === "mouse" && !drag.current) hover = i;
        },
        options,
      );
      card.addEventListener("pointerleave", () => (hover = -1), options);
      card.addEventListener(
        "focus",
        () => {
          if (card.matches(":focus-visible")) focus = i;
        },
        options,
      );
      card.addEventListener("blur", () => (focus = -1), options);
    });
    window.addEventListener("scroll", scroll, { ...options, passive: true });
    mq.addEventListener("change", size, options);
    size();
    raf = requestAnimationFrame(tick);
    return () => {
      ro.disconnect();
      io.disconnect();
      events.abort();
      cancelAnimationFrame(raf);
      heading.style.transform = "";
    };
  }, []);
  return (
    <div
      ref={root}
      className="photo-orbit"
      onPointerDown={(e) => {
        if (e.button !== 0) return;
        dragged.current = false;
        drag.current = { start: e.clientX, angle: target.current };
      }}
      onPointerMove={(e) => {
        if (!drag.current) return;
        const distance = e.clientX - drag.current.start;
        if (Math.abs(distance) > 6) {
          dragged.current = true;
          e.currentTarget.setPointerCapture(e.pointerId);
          target.current =
            drag.current.angle + (distance * 5) / e.currentTarget.clientWidth;
        }
      }}
      onPointerCancel={() => (drag.current = null)}
      onPointerLeave={() => (drag.current = null)}
      onPointerUp={() => (drag.current = null)}
    >
      <svg className="orbit-thread" aria-hidden="true">
        <path
          className="orbit-line"
          fill="none"
          stroke="#aabaff"
          strokeWidth="1.25"
        />
      </svg>
      {frames.map((id, i) => (
        <button
          key={id}
          className="frame"
          onClick={(e) => {
            if (!e.detail || !dragged.current) open(i);
          }}
        >
          <img
            draggable={false}
            src={"/photos/" + id + ".jpg"}
            alt={photos[id]}
          />
          <span>
            View <ArrowUpRight size={14} />
          </span>
        </button>
      ))}
    </div>
  );
}
