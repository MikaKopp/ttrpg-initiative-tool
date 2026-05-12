// CardEditorPanel.tsx

import React, { useEffect, useState } from 'react';

import type {
  Actor,
  ActorCondition,
  ActorType,
} from '../types/Actor';

type CardEditorPanelProps = {
  isOpen: boolean;
  mode: 'create' | 'edit';

  actor?: Actor | null;

  onClose: () => void;

  // We add these now for future functionality
  onCreate?: (actor: Actor) => void;
  onSave?: (actor: Actor) => void;
};

const actorTypes: ActorType[] = [
  'player',
  'enemy',
  'ally',
  'neutral',
];

const actorConditions: ActorCondition[] = [
  'blinded',
  'charmed',
  'deafened',
  'frightened',
  'grappled',
  'incapacitated',
  'invisible',
  'paralyzed',
  'poisoned',
  'prone',
  'restrained',
  'stunned',
  'unconscious',
];

const emptyActor: Actor = {
  id: '',

  name: '',
  type: 'enemy',

  imageUrl: '',

  initiative: 0,

  hp: 0,
  maxHp: 0,

  armorClass: 10,
  speed: 30,

  passivePerception: 10,
  spellSaveDc: 10,

  abilities: {
    str: 10,
    dex: 10,
    con: 10,
    int: 10,
    wis: 10,
    cha: 10,
  },

  conditions: [],

  isConcentrating: false,
  isDead: false,

  notes: '',
};

export default function CardEditorPanel({
  isOpen,
  mode,
  actor,
  onClose,
  onCreate,
  onSave,
}: CardEditorPanelProps) {
  const isEditMode = mode === 'edit';

  const [formData, setFormData] = useState<Actor>(emptyActor);

  useEffect(() => {
    if (isEditMode && actor) {
      setFormData(actor);
    } else {
      setFormData({
        ...emptyActor,
        id: crypto.randomUUID(),
      });
    }
  }, [actor, isEditMode, isOpen]);

  const updateField = <K extends keyof Actor>(
    key: K,
    value: Actor[K]
  ) => {
    setFormData((prev) => ({
      ...prev,
      [key]: value,
    }));
  };

  const updateAbility = (
    key: keyof Actor['abilities'],
    value: number
  ) => {
    setFormData((prev) => ({
      ...prev,
      abilities: {
        ...prev.abilities,
        [key]: value,
      },
    }));
  };

  const toggleCondition = (condition: ActorCondition) => {
    setFormData((prev) => {
      const exists = prev.conditions.includes(condition);

      return {
        ...prev,
        conditions: exists
          ? prev.conditions.filter((c) => c !== condition)
          : [...prev.conditions, condition],
      };
    });
  };

  const rollInitiative = () => {
    const roll = Math.floor(Math.random() * 20) + 1;

    setFormData((prev) => ({
      ...prev,
      initiative: roll,
    }));
  };

  const handleSubmit = () => {
    if (!formData.name.trim()) {
      alert('Name is required');
      return;
    }

    if (isEditMode) {
      onSave?.(formData);
    } else {
      onCreate?.(formData);
    }

    onClose();
  };

  return (
    <aside
      className={`
        h-screen
        overflow-y-auto
        border-l
        border-r
        border-[#b58e57]
        bg-[#242b31]
        transition-all
        duration-300
        ease-in-out
        shadow-2xl

        ${
          isOpen
            ? 'w-[320px] opacity-100 p-4'
            : 'w-0 opacity-0 p-0 overflow-hidden'
        }
      `}
    >
      <div className="flex flex-col gap-5 min-w-[280px]">
        {/* Header */}
        <div>
          <h2 className="text-xl font-semibold text-[#d6b07a]">
            {isEditMode ? 'Edit Card' : 'Create Card'}
          </h2>

          <div className="mt-2 h-px bg-[#b58e57]/30" />
        </div>

        {/* Name */}
        <Section title="Identity">
          <Input
            label="Name *"
            value={formData.name}
            onChange={(v) => updateField('name', v)}
          />

          <Select
            label="Type"
            value={formData.type}
            options={actorTypes}
            onChange={(v) =>
              updateField('type', v as ActorType)
            }
          />
        </Section>

        {/* Combat */}
        <Section title="Combat">
          <div className="flex gap-2">
            <Input
              label="Initiative"
              type="number"
              value={formData.initiative}
              onChange={(v) =>
                updateField('initiative', Number(v))
              }
            />

            <button
              type="button"
              onClick={rollInitiative}
              className="
                mt-[22px]
                h-[42px]
                min-w-[42px]
                rounded-lg
                border
                border-[#b58e57]
                bg-[#c5a574]
                text-gray-700
                font-bold
                transition
                hover:brightness-105
              "
            >
              d20
            </button>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <Input
              label="HP"
              type="number"
              value={formData.hp}
              onChange={(v) =>
                updateField('hp', Number(v))
              }
            />

            <Input
              label="Max HP"
              type="number"
              value={formData.maxHp}
              onChange={(v) =>
                updateField('maxHp', Number(v))
              }
            />

            <Input
              label="Armor Class"
              type="number"
              value={formData.armorClass}
              onChange={(v) =>
                updateField('armorClass', Number(v))
              }
            />

            <Input
              label="Speed"
              type="number"
              value={formData.speed}
              onChange={(v) =>
                updateField('speed', Number(v))
              }
            />

            <Input
              label="Passive Perception"
              type="number"
              value={formData.passivePerception}
              onChange={(v) =>
                updateField(
                  'passivePerception',
                  Number(v)
                )
              }
            />

            <Input
              label="Spell Save DC"
              type="number"
              value={formData.spellSaveDc}
              onChange={(v) =>
                updateField(
                  'spellSaveDc',
                  Number(v)
                )
              }
            />
          </div>
        </Section>

        {/* Ability Scores */}
        <Section title="Ability Scores">
          <div className="grid grid-cols-2 gap-3">
            {Object.entries(formData.abilities).map(
              ([key, value]) => (
                <Input
                  key={key}
                  label={key.toUpperCase()}
                  type="number"
                  value={value}
                  onChange={(v) =>
                    updateAbility(
                      key as keyof Actor['abilities'],
                      Number(v)
                    )
                  }
                />
              )
            )}
          </div>
        </Section>

        {/* Runtime State */}
        <Section title="Status">
          <Checkbox
            label="Concentrating"
            checked={formData.isConcentrating}
            onChange={(v) =>
              updateField('isConcentrating', v)
            }
          />

          <Checkbox
            label="Dead"
            checked={formData.isDead}
            onChange={(v) =>
              updateField('isDead', v)
            }
          />
        </Section>

        {/* Conditions */}
        <Section title="Conditions">
          <div className="grid grid-cols-2 gap-2">
            {actorConditions.map((condition) => (
              <Checkbox
                key={condition}
                label={condition}
                checked={formData.conditions.includes(
                  condition
                )}
                onChange={() =>
                  toggleCondition(condition)
                }
              />
            ))}
          </div>
        </Section>

        {/* Notes */}
        <Section title="Notes">
          <textarea
            value={formData.notes ?? ''}
            onChange={(e) =>
              updateField('notes', e.target.value)
            }
            rows={5}
            className="
              w-full
              rounded-lg
              border
              border-[#b58e57]
              bg-[#1e1e1e]
              px-3
              py-2
              text-sm
              text-white
              outline-none
              transition
              focus:border-[#d6b07a]
            "
          />
        </Section>

        {/* Footer Buttons */}
        <div className="mt-2 flex gap-3 pb-6">
          <button
            type="button"
            onClick={onClose}
            className="
              flex-1
              rounded-xl
              border
              border-[#4b5563]
              bg-[#3b434c]
              px-4
              py-3
              text-sm
              font-semibold
              text-gray-200
              transition
              hover:brightness-110
            "
          >
            Cancel
          </button>

          <button
            type="button"
            onClick={handleSubmit}
            className="
              flex-1
              rounded-xl
              border
              border-[#b58e57]
              bg-[#c5a574]
              px-4
              py-3
              text-sm
              font-semibold
              text-gray-700
              transition
              hover:brightness-105
            "
          >
            {isEditMode ? 'Save' : 'Create'}
          </button>
        </div>
      </div>
    </aside>
  );
}

/* -------------------------------------------------------------------------- */
/*                                   Helpers                                  */
/* -------------------------------------------------------------------------- */

type SectionProps = {
  title: string;
  children: React.ReactNode;
};

function Section({ title, children }: SectionProps) {
  return (
    <section className="flex flex-col gap-3">
      <h3 className="text-sm font-semibold uppercase tracking-wide text-[#d6b07a]">
        {title}
      </h3>

      {children}
    </section>
  );
}

type InputProps = {
  label: string;
  value: string | number;
  onChange: (value: string) => void;
  type?: string;
};

function Input({
  label,
  value,
  onChange,
  type = 'text',
}: InputProps) {
  return (
    <label className="flex flex-col gap-1">
      <span className="text-sm text-gray-300">
        {label}
      </span>

      <input
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="
          rounded-lg
          border
          border-[#b58e57]
          bg-[#1e1e1e]
          px-3
          py-2
          text-sm
          text-white
          outline-none
          transition
          focus:border-[#d6b07a]
        "
      />
    </label>
  );
}

type SelectProps = {
  label: string;
  value: string;
  options: string[];
  onChange: (value: string) => void;
};

function Select({
  label,
  value,
  options,
  onChange,
}: SelectProps) {
  return (
    <label className="flex flex-col gap-1">
      <span className="text-sm text-gray-300">
        {label}
      </span>

      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="
          rounded-lg
          border
          border-[#b58e57]
          bg-[#1e1e1e]
          px-3
          py-2
          text-sm
          text-white
          outline-none
          transition
          focus:border-[#d6b07a]
        "
      >
        {options.map((option) => (
          <option key={option} value={option}>
            {option}
          </option>
        ))}
      </select>
    </label>
  );
}

type CheckboxProps = {
  label: string;
  checked: boolean;
  onChange: (value: boolean) => void;
};

function Checkbox({
  label,
  checked,
  onChange,
}: CheckboxProps) {
  return (
    <label className="flex items-center gap-2 text-sm text-gray-300">
      <input
        type="checkbox"
        checked={checked}
        onChange={(e) =>
          onChange(e.target.checked)
        }
        className="
          h-4
          w-4
          accent-[#c5a574]
        "
      />

      {label}
    </label>
  );
}