import { useCounterStore } from "./state";




export const useCount = () =>
  useCounterStore((state) => state.count);

export const incrementCounter = () =>
  useCounterStore.getState().increment();

export const decrementCounter = () =>
  useCounterStore.getState().decrement();

export const resetCounter = () =>
  useCounterStore.getState().reset();