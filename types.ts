export interface Creature {
  id: string;
  name: string;
  emoji: string;
  unlockThreshold: number;
  pictureCost: number;
  culture: string;
  history: string;
}

export interface Upgrade {
  id: string;
  name: string;
  description: string;
  cost: number;
  multiplier: number;
  type: "click" | "passive";
}

export interface Building {
  id: string;
  name: string;
  cost: number;
  pointsPerSecond: number;
  count: number;
}

export interface CreaturePicture {
  creatureId: string;
  purchased: boolean;
}
