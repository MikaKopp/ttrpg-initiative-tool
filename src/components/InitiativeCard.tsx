import { useState } from 'react';

import type { Actor } from '../types/Actor';

type InitiativeCardProps = {
  actor: Actor;
};

const InitiativeCard = ({
  actor,
}: InitiativeCardProps) => {
  const [showImage, setShowImage] =
    useState(false);

  const stats = [
    {
      label: 'STR',
      value: actor.abilities.str,
    },
    {
      label: 'DEX',
      value: actor.abilities.dex,
    },
    {
      label: 'CON',
      value: actor.abilities.con,
    },
    {
      label: 'INT',
      value: actor.abilities.int,
    },
    {
      label: 'WIS',
      value: actor.abilities.wis,
    },
    {
      label: 'CHA',
      value: actor.abilities.cha,
    },
  ];

  return (
    <div className="relative w-full max-w-[200px] pt-2">
      {/* Sliding Group */}
      <div
        className={`absolute bottom-full left-0 z-10 w-full transition-all duration-300 ease-in-out ${
          showImage
            ? 'translate-y-[12px] opacity-100'
            : 'translate-y-full pointer-events-none opacity-0'
        }`}
      >
        {/* Expand / Collapse Button */}
        <button
          onClick={() =>
            setShowImage((prev) => !prev)
          }
          className="mx-auto flex h-4 w-24 items-center justify-center rounded-t-xl border border-b-0 border-[#b58e57] bg-[#c5a574] text-xl font-bold leading-none text-gray-700 transition hover:brightness-95"
        >
          {showImage ? '↓' : '↑'}
        </button>

        {/* Sliding Image Panel */}
        <div className="overflow-hidden border-x border-t border-[#b58e57] bg-[#c5a574] px-2 pt-2">
          <div className="flex aspect-square items-center justify-center overflow-hidden border border-[#b58e57] bg-[#d9d9d9]">
            {actor.imageUrl ? (
              <img
                src={actor.imageUrl}
                alt={actor.name}
                className="h-full w-full object-cover"
              />
            ) : (
              <span className="text-lg text-gray-700">
                IMAGE
              </span>
            )}
          </div>
        </div>
      </div>

      {/* Closed State Floating Button */}
      {!showImage && (
        <button
          onClick={() => setShowImage(true)}
          className="absolute left-1/2 top-0 z-20 flex h-4 w-24 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-t-xl border border-b-0 border-[#b58e57] bg-[#c5a574] text-xl font-bold leading-none text-gray-700 transition hover:brightness-95"
        >
          ↑
        </button>
      )}

      {/* Main Card */}
      <div className="space-y-1 border border-[#b58e57] bg-[#c5a574] p-2 shadow-lg">
        {/* Top Row */}
        <div className="grid grid-cols-2 gap-1">
          {/* Initiative */}
          <div className="flex flex-col items-center justify-center border border-[#b58e57] bg-[#d9d9d9] py-2 text-center">
            <p className="text-sm uppercase tracking-wide text-gray-700 leading-tight">
              Initiative
            </p>

            <p className="mt-1 text-2xl font-bold">
              {actor.initiative}
            </p>
          </div>

          {/* HP */}
          <div className="flex flex-col items-center justify-center border border-[#b58e57] bg-[#d9d9d9] py-2 text-center">
            <p className="text-sm uppercase tracking-wide text-gray-700">
              HP
            </p>

            <p className="mt-1 text-2xl font-bold">
              {actor.hp}/{actor.maxHp}
            </p>
          </div>
        </div>

        {/* Name */}
        <div className="border border-[#b58e57] bg-[#d9d9d9] px-2 py-3 text-center">
          <p className="text-1xl font-semibold leading-tight text-gray-700">
            {actor.name}
          </p>
        </div>

        {/* AC + Speed */}
        <div className="grid grid-cols-2 gap-1">
          {/* AC */}
          <div className="flex flex-col items-center justify-center border border-[#b58e57] bg-[#d9d9d9] py-2 text-center">
            <p className="text-sm uppercase tracking-wide text-gray-700">
              AC
            </p>

            <p className="mt-1 text-2xl font-bold">
              {actor.armorClass}
            </p>
          </div>

          {/* Speed */}
          <div className="flex flex-col items-center justify-center border border-[#b58e57] bg-[#d9d9d9] py-2 text-center">
            <p className="text-sm uppercase tracking-wide text-gray-700">
              Speed
            </p>

            <p className="mt-1 text-2xl font-bold">
              {actor.speed}
            </p>
          </div>
        </div>

        {/* Ability Scores */}
        <div className="grid grid-cols-6 gap-0.5">
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="border border-[#b58e57] bg-[#d9d9d9] py-0.5 text-center"
            >
              <p className="text-lg font-bold leading-none">
                {stat.value}
              </p>

              <p className="text-xs uppercase tracking-wide text-gray-700">
                {stat.label}
              </p>
            </div>
          ))}
        </div>

        {/* Passive Perception + Spell DC */}
        <div className="grid grid-cols-2 gap-1">
          {/* Passive Perception */}
          <div className="border border-[#b58e57] bg-[#d9d9d9] py-2 text-center">
            <p className="text-sm uppercase tracking-wide text-gray-700">
              Passive Per
            </p>

            <p className="text-xl font-bold">
              {actor.passivePerception}
            </p>
          </div>

          {/* Spell Save DC */}
          <div className="border border-[#b58e57] bg-[#d9d9d9] py-2 text-center">
            <p className="text-sm uppercase tracking-wide text-gray-700">
              Spell DC
            </p>

            <p className="text-xl font-bold">
              {actor.spellSaveDc}
            </p>
          </div>
        </div>

        {/* Bottom Buttons */}
        <div className="flex gap-2 pt-2">
          <button className="h-12 w-12 border border-[#b58e57] bg-[#d9d9d9] text-2xl transition hover:brightness-95">
            ⚡
          </button>

          <button className="h-12 w-12 border border-[#b58e57] bg-[#d9d9d9] text-2xl transition hover:brightness-95">
            ♡
          </button>
        </div>
      </div>
    </div>
  );
};

export default InitiativeCard;