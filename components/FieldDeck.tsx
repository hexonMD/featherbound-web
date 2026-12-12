"use client";
import { useState } from "react";
import { ArrowLeft, ArrowRight, Feather } from "lucide-react";

type Plate = { slug: string; speciesCommon: string; speciesSci: string };
export default function FieldDeck({ birds }: { birds: Plate[] }) {
  const [index, setIndex] = useState(1);
  const cycle = (i: number) => (i + birds.length) % birds.length;
  return (
    <div
      className="field-deck"
      role="region"
      aria-label="Sample field guide cards"
      aria-roledescription="carousel"
      onKeyDown={(e) => {
        if (e.key === "ArrowLeft" || e.key === "ArrowRight") {
          e.preventDefault();
          setIndex(cycle(index + (e.key === "ArrowLeft" ? -1 : 1)));
        }
      }}
    >
      <div className="fan">
        {[-1, 1, 0].map((offset) => {
          const n = cycle(index + offset),
            bird = birds[n];
          return (
            <div
              key={bird.slug}
              aria-hidden={offset !== 0}
              className={"plate " + (offset < 0 ? "left" : offset ? "right" : "front")}
              onClick={offset ? () => setIndex(n) : undefined}
            >
              <div className="plate-border">
                <div className="folio">
                  <Feather size={18} /> No. {String(n + 1).padStart(3, "0")}
                </div>
                <img
                  src={"/guide/" + bird.slug + ".png"}
                  alt=""
                  width="665"
                  height="665"
                  draggable="false"
                />
                <div className="plate-name">{bird.speciesCommon}</div>
                <em>{bird.speciesSci}</em>
                <div className="gilding">✦</div>
              </div>
            </div>
          );
        })}
      </div>
      <div className="deck-controls">
        <button aria-label="Previous bird" onClick={() => setIndex(cycle(index - 1))}>
          <ArrowLeft />
        </button>
        <div>
          {birds.map((b, i) => (
            <button
              key={b.slug}
              aria-label={"Show " + b.speciesCommon}
              aria-pressed={index === i}
              onClick={() => setIndex(i)}
            />
          ))}
        </div>
        <button aria-label="Next bird" onClick={() => setIndex(cycle(index + 1))}>
          <ArrowRight />
        </button>
      </div>
      <span aria-live="polite" className="guide-sr">
        {birds[index].speciesCommon}, {index + 1} of {birds.length}
      </span>
    </div>
  );
}
