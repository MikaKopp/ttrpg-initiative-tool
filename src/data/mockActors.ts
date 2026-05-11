import type { Actor } from '../types/Actor';

export const mockActors: Actor[] = [
  {
    id: '1',

    name: 'Thorin',
    type: 'player',

    initiative: 21,

    hp: 42,
    maxHp: 52,

    armorClass: 18,
    speed: 25,

    passivePerception: 14,
    spellSaveDc: 0,

    abilities: {
      str: 18,
      dex: 12,
      con: 16,
      int: 10,
      wis: 13,
      cha: 11,
    },

    conditions: [],

    isConcentrating: false,
    isDead: false,
  },

  {
    id: '2',

    name: 'Goblin Raider',
    type: 'enemy',

    initiative: 17,

    hp: 7,
    maxHp: 7,

    armorClass: 15,
    speed: 30,

    passivePerception: 9,
    spellSaveDc: 0,

    abilities: {
      str: 8,
      dex: 14,
      con: 10,
      int: 10,
      wis: 8,
      cha: 8,
    },

    conditions: [],

    isConcentrating: false,
    isDead: false,
  },

  {
    id: '3',

    name: 'Elira',
    type: 'player',

    initiative: 15,

    hp: 31,
    maxHp: 31,

    armorClass: 14,
    speed: 30,

    passivePerception: 16,
    spellSaveDc: 15,

    abilities: {
      str: 8,
      dex: 16,
      con: 12,
      int: 14,
      wis: 13,
      cha: 18,
    },

    conditions: [],

    isConcentrating: true,
    isDead: false,
  },

  {
    id: '4',

    name: 'Ogre Brute',
    type: 'enemy',

    initiative: 12,

    hp: 59,
    maxHp: 59,

    armorClass: 11,
    speed: 40,

    passivePerception: 8,
    spellSaveDc: 0,

    abilities: {
      str: 19,
      dex: 8,
      con: 16,
      int: 5,
      wis: 7,
      cha: 7,
    },

    conditions: ['poisoned'],

    isConcentrating: false,
    isDead: false,
  },

  {
    id: '5',

    name: 'Seraphina',
    type: 'ally',

    initiative: 9,

    hp: 24,
    maxHp: 30,

    armorClass: 17,
    speed: 30,

    passivePerception: 15,
    spellSaveDc: 16,

    abilities: {
      str: 10,
      dex: 14,
      con: 12,
      int: 13,
      wis: 18,
      cha: 15,
    },

    conditions: [],

    isConcentrating: true,
    isDead: false,
  },
];