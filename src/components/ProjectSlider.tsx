"use client";

import { ArrowLeft, ArrowRight } from "lucide-react";
import { useId, useRef, useState, type ReactNode, type UIEvent } from "react";

export default function ProjectSlider({ titles, children }: { titles: readonly string[]; children: ReactNode }) {
  const id = useId();
  const track = useRef<HTMLUListElement>(null);
  const [active, setActive] = useState(0);
  const last = titles.length - 1;

  function updateActive({ currentTarget }: UIEvent<HTMLUListElement>) {
    const [first, second] = currentTarget.children as HTMLCollectionOf<HTMLElement>;
    const step = second.offsetLeft - first.offsetLeft;
    if (step > 0) setActive(Math.max(0, Math.min(last, Math.round(currentTarget.scrollLeft / step))));
  }

  function goTo(index: number) {
    const list = track.current;
    if (!list || index < 0 || index > last) return;
    const cards = list.children as HTMLCollectionOf<HTMLElement>;
    list.scrollTo({ left: cards[index].offsetLeft - cards[0].offsetLeft });
  }

  return (
    <div className="project-gallery">
      <ul
        id={id}
        className="project-grid project-slider"
        ref={track}
        onScroll={updateActive}
        aria-label="Selected projects"
        role="list"
      >
        {children}
      </ul>
      <div className="project-controls" role="group" aria-label="Project navigation">
        <button type="button" aria-label="Previous project" aria-controls={id} disabled={active === 0} onClick={() => goTo(active - 1)}>
          <ArrowLeft size={19} aria-hidden="true" />
        </button>
        <div className="project-dots">
          {titles.map((title, index) => (
            <button key={title} type="button" aria-label={`Show ${title}`} aria-controls={id} aria-current={active === index ? "true" : undefined} onClick={() => goTo(index)} />
          ))}
        </div>
        <button type="button" aria-label="Next project" aria-controls={id} disabled={active === last} onClick={() => goTo(active + 1)}>
          <ArrowRight size={19} aria-hidden="true" />
        </button>
        <span className="visually-hidden" aria-live="polite">{active + 1} of {titles.length}. {titles[active]}</span>
      </div>
    </div>
  );
}
