import React from 'react'

import { useState } from 'react';

type InitiativeCardProps = {
    initiative: number;
    maxInitiative?: number;
    hp: number;
    maxHp: number;
    name: string;
    armorClass: number;
    speed: number;
    passivePerception: number;
    spellSaveDc: number;
    stats?: {
        label: string;
        value: number;
    }[];
    imageUrl?: string;
};

const defaultStats = [
    { label: 'WIS', value: 12 },
    { label: 'INT', value: 14 },
    { label: 'DEX', value: 16 },
    { label: 'STR', value: 18 },
    { label: 'CON', value: 15 },
    { label: 'CHA', value: 10 },
];

const InitiativeCard = ({
    initiative,
    maxInitiative = 99,
    hp,
    maxHp,
    name,
    armorClass,
    speed,
    passivePerception,
    spellSaveDc,
    stats = defaultStats,
    imageUrl,
}: InitiativeCardProps) => {
    const [showImage, setShowImage] = useState(false);
    return (
        <div className="relative w-full max-w-[200px] pt-2">
            {/* Sliding Group */}
            <div
                className={`absolute bottom-full left-0 z-10 w-full transition-all duration-300 ease-in-out ${showImage
                        ? 'translate-y-[12px] opacity-100'
                        : 'translate-y-full opacity-0 pointer-events-none'
                    }`}
            >
                {/* Expand / Collapse Button */}
                <button
                    onClick={() => setShowImage((prev) => !prev)}
                    className="mx-auto flex h-4 w-24 items-center justify-center rounded-t-xl border border-b-0 border-[#b58e57] bg-[#c5a574] text-gray-700 text-xl font-bold leading-none transition hover:brightness-95"
                >
                    {showImage ? '↓' : '↑'}
                </button>

                {/* Sliding Image Panel */}
                <div className="overflow-hidden border-x border-t border-[#b58e57] bg-[#c5a574] px-2 pt-2">
                    <div className="aspect-square overflow-hidden border border-[#b58e57] bg-[#d9d9d9] flex items-center justify-center">
                        {imageUrl ? (
                            <img
                                src={imageUrl}
                                alt={name}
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

            {/* Main Card Content */}
            <div className="space-y-1 border border-[#b58e57] bg-[#c5a574] p-2 shadow-lg">
                {/* Your card content */}
            </div>

            {/* Closed State Floating Button */}
            {!showImage && (
                <button
                    onClick={() => setShowImage(true)}
                    className="absolute left-1/2 top-0 z-20 flex h-4 w-24 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-t-xl border border-b-0 border-[#b58e57] bg-[#c5a574] text-gray-700 text-xl font-bold leading-none transition hover:brightness-95"
                >
                    ↑
                </button>
            )}

            <div className="space-y-1 border border-[#b58e57] bg-[#c5a574] p-2 shadow-lg">
                {/* Top Row */}
                <div className="grid grid-cols-2 gap-1">
                    {/* Initiative */}
                    <div className="border border-[#b58e57] bg-[#d9d9d9] py-2 text-center flex flex-col items-center justify-center">
                        <p className="text-sm uppercase tracking-wide text-gray-700 leading-tight">
                            Initiative
                        </p>
                        <p className="mt-1 text-2xl font-bold">{initiative}</p>
                    </div>

                    {/* HP */}
                    <div className="border border-[#b58e57] bg-[#d9d9d9] py-2 text-center flex flex-col items-center justify-center">
                        <p className="text-sm uppercase tracking-wide text-gray-700">HP</p>
                        <p className="mt-1 text-2xl font-bold">
                            {hp}/{maxHp}
                        </p>
                    </div>
                </div>

                {/* Name */}
                <div className="border border-[#b58e57] bg-[#d9d9d9] px-2 py-3 text-center">
                    <p className="text-1xl font-semibold leading-tight text-gray-700">{name}</p>
                </div>

                {/* Bottom Row */}
                <div className="grid grid-cols-2 gap-1">
                    {/* AC */}
                    <div className="border border-[#b58e57] bg-[#d9d9d9] py-2 text-center flex flex-col items-center justify-center">
                        <p className="text-sm uppercase tracking-wide text-gray-700">AC</p>
                        <p className="mt-1 text-2xl font-bold">{armorClass}</p>
                    </div>

                    {/* Speed */}
                    <div className="border border-[#b58e57] bg-[#d9d9d9] py-2 text-center flex flex-col items-center justify-center">
                        <p className="text-sm uppercase tracking-wide text-gray-700">
                            Speed
                        </p>
                        <p className="mt-1 text-2xl font-bold">{speed}</p>
                    </div>
                </div>

                {/* Stats */}
                <div className="grid grid-cols-6 gap-0.5">
                    {stats.map((stat) => (
                        <div
                            key={stat.label}
                            className="border border-[#b58e57] bg-[#d9d9d9] py-0.5 text-center"
                        >
                            <p className="text-lg font-bold leading-none">{stat.value}</p>
                            <p className="text-xs uppercase tracking-wide text-gray-700">
                                {stat.label}
                            </p>
                        </div>
                    ))}
                </div>

                {/* Per & Spell DC Row */}
                <div className="grid grid-cols-2 gap-1">
                    {/* Passive Perception */}
                    <div className="border border-[#b58e57] bg-[#d9d9d9] py-2 text-center">
                        <p className="text-sm uppercase tracking-wide text-gray-700">
                            Passive Per
                        </p>
                        <p className="text-xl font-bold">{passivePerception}</p>
                    </div>

                    {/* Spell Save DC */}
                    <div className="border border-[#b58e57] bg-[#d9d9d9] py-2 text-center">
                        <p className="text-sm uppercase tracking-wide text-gray-700">
                            Spell DC
                        </p>
                        <p className="text-xl font-bold">{spellSaveDc}</p>
                    </div>
                </div>

                {/* Bottom Buttons */}
                <div className="flex gap-2 pt-2">
                    <button className="h-12 w-12 border border-[#b58e57] bg-[#d9d9d9] text-2xl hover:brightness-95 transition">
                        ⚡
                    </button>

                    <button className="h-12 w-12 border border-[#b58e57] bg-[#d9d9d9] text-2xl hover:brightness-95 transition">
                        ♡
                    </button>
                </div>
            </div>
        </div>
    );
}

export default InitiativeCard

