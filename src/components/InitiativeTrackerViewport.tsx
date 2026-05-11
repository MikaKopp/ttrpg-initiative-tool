import { useMemo, useState, type WheelEvent } from 'react';

import InitiativeCard from './InitiativeCard';

import type { Actor } from '../types/Actor';

type InitiativeTrackerViewportProps = {
  actors: Actor[];
};

const CARD_WIDTH = 200;
const CARD_GAP = 32;

export default function InitiativeTrackerViewport({
  actors,
}: InitiativeTrackerViewportProps) {
  const [focusedIndex, setFocusedIndex] = useState(0);

  const sortedActors = useMemo(() => {
    return [...actors].sort(
      (a, b) => b.initiative - a.initiative
    );
  }, [actors]);

  function moveLeft() {
    setFocusedIndex((prev) =>
      Math.max(prev - 1, 0)
    );
  }

  function moveRight() {
    setFocusedIndex((prev) =>
      Math.min(
        prev + 1,
        sortedActors.length - 1
      )
    );
  }

  function handleWheel(
    event: WheelEvent<HTMLDivElement>
  ) {
    event.preventDefault();

    if (event.deltaY > 0 || event.deltaX > 0) {
      moveRight();
    } else {
      moveLeft();
    }
  }

  return (
    <div
      onWheel={handleWheel}
      className="relative flex h-[900px] w-full items-center justify-center overflow-hidden"
    >
      {/* Left Fade */}
      <div className="pointer-events-none absolute left-0 top-0 z-20 h-full w-40 bg-gradient-to-r from-[#1e1e1e] to-transparent" />

      {/* Right Fade */}
      <div className="pointer-events-none absolute right-0 top-0 z-20 h-full w-40 bg-gradient-to-l from-[#1e1e1e] to-transparent" />

      {/* Cards */}
      {sortedActors.map((actor, index) => {
        const offset =
          index - focusedIndex;

        const distance = Math.abs(offset);

        const isFocused =
          index === focusedIndex;

        const xPosition =
          offset * (CARD_WIDTH + CARD_GAP);

        return (
          <div
            key={actor.id}
            className="absolute transition-all duration-300 ease-out"
            style={{
              transform: `
                translateX(${xPosition}px)
                scale(${
                  isFocused
                    ? 1
                    : distance === 1
                    ? 0.92
                    : 0.82
                })
              `,

              opacity:
                distance > 2
                  ? 0.15
                  : distance === 2
                  ? 0.4
                  : distance === 1
                  ? 0.7
                  : 1,

              zIndex: 100 - distance,
            }}
          >
            <InitiativeCard
              initiative={actor.initiative}
              hp={actor.hp}
              maxHp={actor.maxHp}
              name={actor.name}
              armorClass={actor.armorClass}
              speed={actor.speed}
              passivePerception={
                actor.passivePerception
              }
              spellSaveDc={
                actor.spellSaveDc
              }
              imageUrl={actor.imageUrl}
            />
          </div>
        );
      })}

      {/* Left Button */}
      <button
        onClick={moveLeft}
        hidden={focusedIndex === 0}
        className="absolute left-[calc(55%-220px)] top-1/2 z-30 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border-2 border-[#b58e57] bg-[#c5a574] text-3xl font-bold text-black transition hover:brightness-95 disabled:cursor-not-allowed disabled:opacity-40"
      >
        ‹
      </button>

      {/* Right Button */}
      <button
        onClick={moveRight}
        hidden={
          focusedIndex === sortedActors.length - 1
        }
        className="absolute left-[calc(46%+165px)] top-1/2 z-30 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border-2 border-[#b58e57] bg-[#c5a574] text-3xl font-bold text-black transition hover:brightness-95 disabled:cursor-not-allowed disabled:opacity-40"
      >
        ›
      </button>
    </div>
  );
}