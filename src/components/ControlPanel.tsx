// ControlPanel.tsx

import React from "react";

type ControlPanelProps = {
  widthClassName?: string;
};

const ControlPanel: React.FC<ControlPanelProps> = ({
  widthClassName = "w-1/5",
}) => {
  return (
    <aside
      className={`
        ${widthClassName}
        h-screen
        bg-[#2a3138]
        border-l
        border-[#b58e57]
        flex
        flex-col
        p-4
        shadow-2xl
      `}
    >
      {/* Header */}
      <div className="mb-6">
        <h2 className="text-[#d6b07a] text-xl font-semibold tracking-wide">
          Control Menu
        </h2>

        <div className="mt-2 h-px w-full bg-[#b58e57]/30" />
      </div>

      {/* Buttons container */}
      <div className="flex flex-col gap-3 overflow-y-auto">
        <button
          className="
            w-full
            rounded-xl
            border
            border-[#b58e57]
            bg-[#c5a574]
            px-4
            py-3
            text-sm
            font-semibold
            text-gray-700
            transition-all
            duration-200
            hover:brightness-105
            hover:shadow-lg
            active:scale-[0.98]
          "
        >
          Add card
        </button>

        {/* Future buttons go here */}
      </div>
    </aside>
  );
};

export default ControlPanel;