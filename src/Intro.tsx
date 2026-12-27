import { animate, motion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { SkipForward } from "lucide-react";
import Walker from "./Walker";

export default function Intro() {
  const dialog = useRef<HTMLDialogElement>(null);
  const [progress, update] = useState(0);
  const [playing, play] = useState(false);
  useEffect(() => {
    const el = dialog.current!;
    const mq = matchMedia("(prefers-reduced-motion: reduce)");
    function start() {
      if (el.open) return;
      update(0);
      el.showModal();
      play(true);
    }
    function close() {
      el.close();
    }
    const replay = document.querySelector("[data-replay]")!;
    replay.addEventListener("click", start);
    mq.addEventListener("change", close);
    if (!location.hash && !mq.matches && scrollY < 5) start();
    document.documentElement.classList.remove("intro-pending");
    return () => {
      replay.removeEventListener("click", start);
      mq.removeEventListener("change", close);
    };
  }, []);
  useEffect(() => {
    if (!playing) return;
    const el = dialog.current!;
    const control = animate(0, 1, {
      duration: 4.6,
      ease: "linear",
      onUpdate: update,
      onComplete: () => el.close(),
    });
    return () => control.stop();
  }, [playing]);

  // The last shove sends the panel offscreen. Tie footfalls to distance travelled.
  const travel = progress * 0.69 + Math.max(0, progress - 0.48) ** 2 * 4.9;
  const edge = 0.33 + travel;
  const exit = Math.max(0, Math.min(1, (progress - 0.83) / 0.17));
  const stride =
    typeof window === "undefined"
      ? 4
      : innerWidth /
        ((innerWidth <= innerHeight
          ? innerWidth * 0.56
          : Math.min(innerHeight * 0.54, innerWidth * 0.71)) *
          0.495);
  return (
    <dialog
      ref={dialog}
      className="intro-film"
      style={{ opacity: 1 - exit ** 3 }}
      aria-label="Aegion Nexus introduction"
      onClose={() => play(false)}
    >
      {playing && (
        <>
          <div className="intro-title">
            {["AEGION", "NEXUS"].map((word, i) => (
              <motion.svg
                key={word}
                viewBox="0 0 840 225"
                aria-hidden="true"
                style={{ x: (i === 0 ? -1 : 1) * exit ** 2 * 110 + "vw" }}
              >
                <text
                  textAnchor="middle"
                  x="420"
                  y="209"
                  textLength={i ? 740 : 820}
                  lengthAdjust="spacingAndGlyphs"
                >
                  {word}
                </text>
              </motion.svg>
            ))}
          </div>
          <motion.div className="push-panel" style={{ x: edge * 100 + "vw" }}>
            <Walker phase={travel * stride + 0.1} />
          </motion.div>
          <button className="skip-film" onClick={() => dialog.current?.close()}>
            Skip intro <SkipForward size={16} />
          </button>
        </>
      )}
    </dialog>
  );
}
