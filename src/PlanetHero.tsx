import { useEffect, useRef, useState } from "react";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import { ArrowDown, MoveHorizontal, Pause, Play, Images } from "lucide-react";
import AsteroidBeltPlanet, {
  type BeltPlanetParams,
} from "@/components/ui/asteroid-belt-planet";

function framing(width: number, height: number): Partial<BeltPlanetParams> {
  const aspect = width / height;
  const narrow = aspect < 0.8;
  return {
    center: [0.5, narrow ? 0.465 : 0.5],
    size: narrow
      ? Math.min(1.07, 0.65 / aspect)
      : Math.min(height < 650 ? 0.96 : 1.08, 1.02 * Math.max(1, aspect)),
    ink: "#d2dbff",
    background: "#080b16",
    beltOuter: 2.21,
    roll: narrow ? 26 : 12,
    tilt: narrow ? 22 : 14,
    grain: 0.55,
    stars: 1.25,
    levels: 5,
    lightFront: 0.37,
    rocks: width < 650 ? 3000 : 5200,
  };
}

export default function PlanetHero() {
  const host = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const { scrollY } = useScroll();
  const distance = useMotionValue(1);
  const progress = useTransform(() =>
    Math.min(1, Math.max(0, scrollY.get() / distance.get())),
  );
  const glide = useSpring(progress, {
    stiffness: 175,
    damping: 28,
    mass: 0.55,
  });
  const zoom = useTransform(glide, (t) => 1 + 6.2 * t * t);
  const fade = useTransform(progress, [0, 0.17], [1, 0]);
  const lift = useTransform(progress, [0, 0.21], [0, -64]);
  const sink = useTransform(progress, [0, 0.21], [0, 52]);
  const dissolve = useTransform(glide, [0, 0.28, 0.59, 0.91], [1, 1, 0.17, 0]);
  const visibility = useTransform(progress, (t) =>
    t >= 0.17 ? ("hidden" as const) : ("visible" as const),
  );
  const [paused, setPaused] = useState(false);
  const [scene, setScene] = useState(() => framing(1440, 800));
  useEffect(() => {
    const observer = new ResizeObserver(([entry]) => {
      const { width, height } = entry.contentRect;
      distance.set(Math.max(1, track.current!.offsetHeight - height));
      setScene(framing(width, height));
    });
    observer.observe(host.current!);
    return () => observer.disconnect();
  }, [distance]);
  return (
    <div ref={track} className="planet-track">
      <motion.div
        ref={host}
        className="planet-host"
        style={reduced ? {} : { opacity: dissolve }}
      >
        <AsteroidBeltPlanet
          zoom={zoom}
          params={scene}
          height="100%"
          reform={3200}
          paused={paused}
          aria-label="Aegion Nexus community and interactive asteroid belt"
        >
          <motion.div
            className="planet-copy"
            style={reduced ? {} : { opacity: fade, y: lift }}
          >
            <div className="label flex items-center gap-3">
              <span aria-hidden="true">✦</span> Student-led · Vizag, India
            </div>
            <h1>
              <span data-shatter>Aegion</span> <em data-shatter>Nexus</em>
            </h1>
          </motion.div>
          <motion.div
            className="planet-footer"
            style={reduced ? {} : { opacity: fade, y: sink, visibility }}
          >
            <p>
              A community of curious minds learning, experimenting, and building
              together.
            </p>
            <div className="planet-actions">
              <a className="pill" href="#people">
                Explore community <ArrowDown size={17} />
              </a>
              <a href="#photos" className="photo-link">
                <Images size={18} />
                Gallery
              </a>
            </div>
          </motion.div>
          <motion.div
            className="planet-controls"
            style={reduced ? {} : { opacity: fade, visibility }}
          >
            <span>
              <MoveHorizontal size={18} /> Drag the belt or throw a rock
            </span>
            <button
              className="circle"
              aria-label={
                paused ? "Resume planet animation" : "Pause planet animation"
              }
              onClick={() => setPaused(!paused)}
            >
              {paused ? <Play /> : <Pause />}
            </button>
          </motion.div>
        </AsteroidBeltPlanet>
      </motion.div>
    </div>
  );
}
