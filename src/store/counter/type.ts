

export interface IInitialState {
    count: number;
}

interface IAction { 
  increment: () => void;
    decrement: () => void;
    reset: () => void;
}
export interface CounterState extends IInitialState, IAction { };

