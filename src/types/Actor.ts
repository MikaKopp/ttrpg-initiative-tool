export type AbilityScores = {
  str: number;
  dex: number;
  con: number;
  int: number;
  wis: number;
  cha: number;
};

export type ActorType =
  | 'player'
  | 'enemy'
  | 'ally'
  | 'neutral';

export type ActorCondition =
  | 'blinded'
  | 'charmed'
  | 'deafened'
  | 'frightened'
  | 'grappled'
  | 'incapacitated'
  | 'invisible'
  | 'paralyzed'
  | 'poisoned'
  | 'prone'
  | 'restrained'
  | 'stunned'
  | 'unconscious';

export type Actor = {
  // Core identity
  id: string;

  name: string;
  type: ActorType;

  // Visuals
  imageUrl?: string;

  // Combat
  initiative: number;

  hp: number;
  maxHp: number;

  armorClass: number;
  speed: number;

  passivePerception: number;
  spellSaveDc: number;

  // Stats
  abilities: AbilityScores;

  // Runtime state
  conditions: ActorCondition[];

  isConcentrating: boolean;
  isDead: boolean;

  // Metadata
  notes?: string;
};