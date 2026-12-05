import { StateCreator } from "zustand";
import { CounterState } from "./type";
import { initialState } from "./initialState";

export const counterStore: StateCreator<CounterState,
    [["zustand/devtools", never], ["zustand/persist", unknown]]
> = ((set) => ({
  ...initialState,
  increment: () => set((state) => ({ count: state.count + 1 }), false, 'increment'),
  decrement: () => set((state) => ({ count: state.count - 1 }), false, 'decrement'),
  reset: () => set({ count: 0 }, false, "counter/reset"),
 }))