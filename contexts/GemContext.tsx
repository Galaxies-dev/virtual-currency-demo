import React, { createContext, useCallback, useContext, useEffect, useReducer } from "react";
import Purchases from "react-native-purchases";

interface GemState {
  balance: number;
  loading: boolean;
}

interface GemContextValue extends GemState {
  refreshBalance: () => Promise<void>;
  spendGems: (amount: number, itemId: string) => Promise<boolean>;
}

const GemContext = createContext<GemContextValue | null>(null);

type Action =
  | { type: "SET_BALANCE"; balance: number }
  | { type: "SET_LOADING"; loading: boolean };

function reducer(state: GemState, action: Action): GemState {
  switch (action.type) {
    case "SET_BALANCE":
      return { ...state, balance: action.balance, loading: false };
    case "SET_LOADING":
      return { ...state, loading: action.loading };
  }
}

export function GemProvider({ children }: { children: React.ReactNode }) {
  const [state, dispatch] = useReducer(reducer, { balance: 0, loading: true });

  const fetchBalance = useCallback(async () => {
    try {
      const currencies = await Purchases.getVirtualCurrencies();
      const gems = currencies.all["GEM"];
      dispatch({ type: "SET_BALANCE", balance: gems?.balance ?? 0 });
    } catch (e) {
      console.error("Failed to fetch gem balance:", e);
      dispatch({ type: "SET_LOADING", loading: false });
    }
  }, []);

  const refreshBalance = useCallback(async () => {
    await Purchases.invalidateVirtualCurrenciesCache();
    await fetchBalance();
  }, [fetchBalance]);

  useEffect(() => {
    fetchBalance();
  }, [fetchBalance]);

  const spendGems = useCallback(
    async (amount: number, itemId: string): Promise<boolean> => {
      try {
        const info = await Purchases.getCustomerInfo();
        const res = await fetch("/api/spend", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ customerId: info.originalAppUserId, amount, itemId }),
        });
        if (!res.ok) {
          const error = await res.json();
          throw new Error(error.message ?? "Spend failed");
        }
        await refreshBalance();
        return true;
      } catch (e) {
        console.error("Failed to spend gems:", e);
        return false;
      }
    },
    [refreshBalance]
  );

  return (
    <GemContext.Provider value={{ ...state, refreshBalance, spendGems }}>
      {children}
    </GemContext.Provider>
  );
}

export function useGems() {
  const ctx = useContext(GemContext);
  if (!ctx) throw new Error("useGems must be used within GemProvider");
  return ctx;
}
