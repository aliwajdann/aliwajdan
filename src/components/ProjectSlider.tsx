"use client";

import { useId, useRef, useState, type ReactNode, type UIEvent } from "react";

export default function ProjectSlider({ titles, children }: { titles: readonly string[]; children: ReactNode }) {
  const id = useId();
  const track = useRef<HTMLUListElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  function updateActiveProject({ currentTarget }: UIEvent<HTMLUListElement>) {
    const [first, second] = currentTarget.children as HTMLCollectionOf<HTMLElement>;
    const step = second && second.offsetLeft - first.offsetLeft;
    if (step > 0) setActiveIndex(Math.max(0, Math.min(titles.length - 1, Math.round(currentTarget.scrollLeft / step))));
  }

  function scrollToProject(index: number) {
    const list = track.current;
    if (!list) return;
    const cards = list.children as HTMLCollectionOf<HTMLElement>;
    list.scrollTo({ left: cards[index].offsetLeft - cards[0].offsetLeft });
  }

  return (
    <>
      <ul id={id} className="project-grid project-slider" ref={track} onScroll={updateActiveProject} role="list">
        {children}
      </ul>
      <div className="project-indicators" role="group" aria-label="Featured project navigation">
        {titles.map((title, index) => (
          <button
            type="button"
            key={title}
            aria-label={`Show ${title}`}
            aria-controls={id}
            aria-current={index === activeIndex ? "true" : undefined}
            onClick={() => scrollToProject(index)}
          />
        ))}
      </div>
    </>
  );
}
