import {
  createContext,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from 'react';

import type { Actor } from '../types/Actor';

type CombatContextType = {
  // State
  actors: Actor[];

  activeActorId: string | null;

  // Derived data
  sortedActors: Actor[];

  // Actor management
  addActor: (actor: Actor) => void;

  removeActor: (id: string) => void;

  updateActor: (
    id: string,
    updates: Partial<Actor>
  ) => void;

  // Turn order
  setActiveActor: (id: string) => void;

  nextTurn: () => void;

  previousTurn: () => void;

  // Encounter
  clearEncounter: () => void;
};

const CombatContext = createContext<
  CombatContextType | undefined
>(undefined);

type CombatProviderProps = {
  children: ReactNode;
};

export function CombatProvider({
  children,
}: CombatProviderProps) {
  const [actors, setActors] = useState<Actor[]>([]);

  const [activeActorId, setActiveActorId] =
    useState<string | null>(null);

  // Sorted initiative order
  const sortedActors = useMemo(() => {
    return [...actors].sort(
      (a, b) => b.initiative - a.initiative
    );
  }, [actors]);

  // Add actor
  function addActor(actor: Actor) {
    setActors((prev) => [...prev, actor]);
  }

  // Remove actor
  function removeActor(id: string) {
    setActors((prev) =>
      prev.filter((actor) => actor.id !== id)
    );

    // Clear active actor if removed
    //TODO Make sure that there is active actor if still actor in encounter. So next initiative below deleted should be new active
    if (activeActorId === id) {
      setActiveActorId(null);
    }
  }

  // Update actor
  function updateActor(
    id: string,
    updates: Partial<Actor>
  ) {
    setActors((prev) =>
      prev.map((actor) =>
        actor.id === id
          ? { ...actor, ...updates }
          : actor
      )
    );
  }

  // Set active actor
  function setActiveActor(id: string) {
    setActiveActorId(id);
  }

  // Next turn
  function nextTurn() {
    if (sortedActors.length === 0) return;

    // No active actor yet
    if (!activeActorId) {
      setActiveActorId(sortedActors[0].id);
      return;
    }

    const currentIndex = sortedActors.findIndex(
      (actor) => actor.id === activeActorId
    );

    const nextIndex =
      currentIndex >= sortedActors.length - 1
        ? 0
        : currentIndex + 1;

    setActiveActorId(
      sortedActors[nextIndex].id
    );
  }

  // Previous turn
  function previousTurn() {
    if (sortedActors.length === 0) return;

    // No active actor yet
    if (!activeActorId) {
      setActiveActorId(sortedActors[0].id);
      return;
    }

    const currentIndex = sortedActors.findIndex(
      (actor) => actor.id === activeActorId
    );

    const previousIndex =
      currentIndex <= 0
        ? sortedActors.length - 1
        : currentIndex - 1;

    setActiveActorId(
      sortedActors[previousIndex].id
    );
  }

  // Clear encounter
  function clearEncounter() {
    setActors([]);
    setActiveActorId(null);
  }

  return (
    <CombatContext.Provider
      value={{
        actors,

        activeActorId,

        sortedActors,

        addActor,

        removeActor,

        updateActor,

        setActiveActor,

        nextTurn,

        previousTurn,

        clearEncounter,
      }}
    >
      {children}
    </CombatContext.Provider>
  );
}

export function useCombat() {
  const context = useContext(CombatContext);

  if (!context) {
    throw new Error(
      'useCombat must be used inside CombatProvider'
    );
  }

  return context;
}