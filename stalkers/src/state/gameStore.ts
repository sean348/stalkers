import { create } from "zustand"

type GameState = {
  minutes: number;
  found: string[]; // everything the user found
  pinned: string[]; // everything the user pinned to the board

  addTime: (mins: number) => void;
  find: (id: string) => void;
  pin: (id: string) => void;
  unpin: (id: string) => void;
  reset: () => void;
}

export const useGameStore = create<GameState>((set) => ({
  minutes: 0,
  found: [],
  pinned: [],

  addTime: (mins) => set((s) => ({ minutes: s.minutes + mins})),
  find: (id) => set((s) => (s.found.includes(id) ? s : { found: [...s.found, id] })),
  pin: (id) => set((s) => (s.pinned.includes(id) ? s : { pinned: [...s.pinned, id] })),
  unpin: (id) => set((s) => ({ pinned: s.pinned.filter((pinnedId) => pinnedId !== id)})),
  reset: () => set({ minutes: 0, found: [], pinned: [] }),
}));
