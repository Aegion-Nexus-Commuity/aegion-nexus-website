import { useMemo, useRef, useState } from "react";
import ArcGallery from "@/components/ui/arc-gallery";
import { ArrowLeft, ArrowRight, X, Expand } from "lucide-react";
import photos from "./content/photos.json";
import events from "./content/events.json";
import { motion, useReducedMotion } from "framer-motion";

export default function Gallery({
  ids,
  mosaic = false,
  arc = false,
  onUnavailable,
}: {
  ids: number[];
  mosaic?: boolean;
  arc?: boolean;
  onUnavailable?: () => void;
}) {
  const reduce = useReducedMotion();
  const list = ids;
  const items = useMemo(
    () =>
      ids.map((photo) => {
        const album = events.find((e) => e.photos.includes(photo))!;
        return {
          title: album.title,
          caption: photos[photo],
          image: "/photos/" + photo + ".jpg",
        };
      }),
    [ids],
  );
  const [index, set] = useState(0);
  const modal = useRef<HTMLDialogElement>(null);
  const start = useRef(0);
  const shift = (n: number) => (index + n + list.length) % list.length;
  const move = (n: number) => set(shift(n));
  const id = list[index % list.length];
  const event = events.find((e) => e.photos.includes(id))!;
  const arrows = (
    <>
      <button
        className="circle"
        aria-label="Previous photo"
        onClick={() => move(-1)}
      >
        <ArrowLeft />
      </button>
      <span className="count">
        {String(index + 1).padStart(2, "0")} <span>/</span> {list.length}
      </span>
      <button
        className="circle"
        aria-label="Next photo"
        onClick={() => move(1)}
      >
        <ArrowRight />
      </button>
    </>
  );
  const touch = {
    onTouchStart: (e: React.TouchEvent) =>
      (start.current = e.touches[0].clientX),
    onTouchEnd: (e: React.TouchEvent) => {
      const dx = e.changedTouches[0].clientX - start.current;
      if (Math.abs(dx) > 45) move(dx < 0 ? 1 : -1);
    },
  };
  return (
    <div className={arc ? "arc-wrap" : mosaic ? "photo-wall" : "album"}>
      {arc ? (
        <ArcGallery
          items={items}
          onUnavailable={onUnavailable}
          onSelect={(i) => {
            set(i);
            modal.current?.showModal();
          }}
          ratio={1.23}
          accent="#c1cbff"
          ink="#c3cadf"
          titleWeight={550}
          cursor={<span className="arc-cursor">View</span>}
        />
      ) : (
        <div className="pictures" data-count={list.length}>
          {list.map((photo, pos) => {
            return (
              <motion.button
                key={photo}
                className="shot"
                layout={mosaic && !reduce ? "position" : false}
                transition={{ duration: 0.36, ease: [0.2, 0.7, 0.2, 1] }}
                onClick={() => {
                  set(pos);
                  modal.current?.showModal();
                }}
              >
                <img
                  src={"/photos/" + photo + ".jpg"}
                  alt={photos[photo]}
                  loading="lazy"
                />
                {mosaic && (
                  <span aria-hidden="true">
                    {events.find((e) => e.photos.includes(photo))?.title}
                  </span>
                )}
                <Expand size={19} />
              </motion.button>
            );
          })}
        </div>
      )}

      <dialog
        ref={modal}
        className="viewer gallery-viewer"
        aria-label="Photo viewer"
        onKeyDown={(e) => {
          if (e.key === "ArrowLeft") move(-1);
          if (e.key === "ArrowRight") move(1);
        }}
      >
        <button
          className="close circle"
          aria-label="Close"
          onClick={() => modal.current?.close()}
        >
          <X />
        </button>
        <img
          key={id}
          {...touch}
          src={"/photos/" + id + ".jpg"}
          alt={photos[id]}
        />
        <div className="viewer-info">
          <div aria-live="polite">
            <a href={"/events/" + event.id + "/"}>{event.title} ↗</a>
            <p>{photos[id]}</p>
          </div>
          <div className="controls">{arrows}</div>
        </div>
      </dialog>
    </div>
  );
}
