import React, {
  createContext,
  useContext,
  useReducer,
  useEffect,
  useCallback,
} from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";

const STORAGE_KEY = "dungeon_inventory";

interface InventoryState {
  ownedItems: string[];
  loaded: boolean;
}

interface InventoryContextValue extends InventoryState {
  addItem: (itemId: string) => void;
  ownsItem: (itemId: string) => boolean;
}

const InventoryContext = createContext<InventoryContextValue | null>(null);

type Action =
  | { type: "LOAD"; items: string[] }
  | { type: "ADD"; itemId: string };

function reducer(state: InventoryState, action: Action): InventoryState {
  switch (action.type) {
    case "LOAD":
      return { ownedItems: action.items, loaded: true };
    case "ADD":
      if (state.ownedItems.includes(action.itemId)) return state;
      return { ...state, ownedItems: [...state.ownedItems, action.itemId] };
  }
}

export function InventoryProvider({ children }: { children: React.ReactNode }) {
  const [state, dispatch] = useReducer(reducer, {
    ownedItems: [],
    loaded: false,
  });

  useEffect(() => {
    AsyncStorage.getItem(STORAGE_KEY).then((raw) => {
      dispatch({ type: "LOAD", items: raw ? JSON.parse(raw) : [] });
    });
  }, []);

  useEffect(() => {
    if (state.loaded) {
      AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(state.ownedItems));
    }
  }, [state.ownedItems, state.loaded]);

  const addItem = useCallback((itemId: string) => {
    dispatch({ type: "ADD", itemId });
  }, []);

  const ownsItem = useCallback(
    (itemId: string) => state.ownedItems.includes(itemId),
    [state.ownedItems]
  );

  return (
    <InventoryContext.Provider value={{ ...state, addItem, ownsItem }}>
      {children}
    </InventoryContext.Provider>
  );
}

export function useInventory() {
  const ctx = useContext(InventoryContext);
  if (!ctx)
    throw new Error("useInventory must be used within InventoryProvider");
  return ctx;
}
