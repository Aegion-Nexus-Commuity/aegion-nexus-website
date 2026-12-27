import { motion, useReducedMotion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { ArrowUpRight, Plus, Minus } from "lucide-react";
import events from "./content/events.json";
import people from "./content/people.json";
import EventSky from "./EventSky";

export function People() {
  const reduce = useReducedMotion();
  const [active, set] = useState("");
  return (
    <div className="grid gap-4">
      {people.map((person) => {
        const open = active === person.name;
        return (
          <article className="member" key={person.name}>
            <button
              className="flex gap-4 items-center w-full text-left"
              aria-expanded={open}
              onClick={() => set(open ? "" : person.name)}
            >
              <span className="avatar">
                {person.name.split(" ").map((s) => s[0])}
              </span>
              <span className="grow">
                <strong>{person.name}</strong>
                <small>{person.about}</small>
              </span>
              {open ? <Minus /> : <Plus />}
            </button>
            <AnimatePresence initial={false}>
              {open && (
                <motion.div
                  className="overflow-hidden"
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: reduce ? 0 : 0.35 }}
                >
                  <blockquote className="mt-6 mb-4">
                    “{person.quote}”
                  </blockquote>
                  <div className="flex gap-2">
                    {person.interests.map((i) => (
                      <span className="tag" key={i}>
                        {i}
                      </span>
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </article>
        );
      })}
    </div>
  );
}
export function Events() {
  const reduce = useReducedMotion();
  const [tab, set] = useState("All");
  return (
    <>
      <div className="flex gap-2 flex-wrap my-8">
        {["All", "Upcoming", "Archive"].map((t) => (
          <button
            key={t}
            className="filter"
            aria-pressed={tab === t}
            onClick={() => set(t)}
          >
            {t}
          </button>
        ))}
      </div>
      <div className="event-grid">
        {events
          .filter((e) => tab === "All" || (tab === "Upcoming") === !!e.schedule)
          .map((e) => (
            <motion.a
              key={e.id}
              className="event-card"
              href={"/events/" + e.id + "/"}
              layout={reduce ? false : "position"}
              initial={false}
              onPointerMove={(ev) => {
                if (reduce || ev.pointerType !== "mouse") return;
                const card = ev.currentTarget;
                const box = card.getBoundingClientRect();
                card.style.setProperty(
                  "--pan-x",
                  (0.5 - (ev.clientX - box.left) / box.width) * 5 + "%",
                );
                card.style.setProperty(
                  "--pan-y",
                  (0.5 - (ev.clientY - box.top) / box.height) * 5 + "%",
                );
              }}
              onPointerLeave={(ev) => {
                ev.currentTarget.style.removeProperty("--pan-x");
                ev.currentTarget.style.removeProperty("--pan-y");
              }}
            >
              <EventSky id={e.id} />
              <div className="event-meta">
                <span>
                  {e.schedule || "Past event"} &nbsp; / &nbsp; {e.type}
                </span>
                <ArrowUpRight aria-hidden />
              </div>
              <div className="event-copy">
                <h3>{e.title}</h3>
                <p>{e.intro}</p>
              </div>
            </motion.a>
          ))}
      </div>
    </>
  );
}
