import { create } from 'zustand'
import { createJSONStorage, devtools, persist } from 'zustand/middleware'
import { CounterState, } from './type'
import { counterStore } from './stateFunction';





export const useCounterStore = create<CounterState>()(
  devtools(
    persist(counterStore, {
      name: "counter-storage",
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => ({
        count: state.count,
      }),
    }),
    {
      name: "CounterStore",
    }
  )
);



//middlewares

//persist
//persist збереження стейту в localStorage, щоб при перезавантаженні сторінки стан зберігався
//name: "counter-storage", назва ключа в localStorage, де буде зберігатися стан
//  storage: createJSONStorage(() => localStorage), вказуємо, що будемо використовувати localStorage для збереження стану
//  partialize: (state) => ({ count: state.count }), вказуємо, що будемо зберігати тільки count, а не весь стан

//devtools
//devtools дозволяє відслідковувати зміни стану в Redux DevTools, що дуже зручно для дебагу
//devtools(counterStore) обгортаємо наш store в devtools, щоб мати можливість відслідковувати зміни стану