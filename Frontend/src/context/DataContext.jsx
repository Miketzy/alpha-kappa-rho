import { createContext, useContext, useEffect, useMemo, useState } from "react";
import * as seed from "../data/seed";

const DataContext = createContext(null);

const STORE_KEY = "akr_data_v1";

function loadInitial() {
  try {
    const raw = localStorage.getItem(STORE_KEY);
    if (raw) return JSON.parse(raw);
  } catch {
    /* fall through to seed */
  }
  return {
    members: seed.members,
    events: seed.events,
    announcements: seed.announcements,
    finances: seed.finances,
  };
}

// Generate a short unique id without external deps (Math.random is fine client-side).
function uid(prefix) {
  return `${prefix}-${Date.now().toString(36)}${Math.floor(Math.random() * 1000)}`;
}

export function DataProvider({ children }) {
  const [state, setState] = useState(loadInitial);

  useEffect(() => {
    localStorage.setItem(STORE_KEY, JSON.stringify(state));
  }, [state]);

  // Generic CRUD factory for a collection key.
  function makeCrud(key, prefix) {
    return {
      add: (item) =>
        setState((s) => ({ ...s, [key]: [{ id: uid(prefix), ...item }, ...s[key]] })),
      update: (id, patch) =>
        setState((s) => ({
          ...s,
          [key]: s[key].map((it) => (it.id === id ? { ...it, ...patch } : it)),
        })),
      remove: (id) =>
        setState((s) => ({ ...s, [key]: s[key].filter((it) => it.id !== id) })),
    };
  }

  const api = useMemo(
    () => ({
      ...state,
      members_ops: makeCrud("members", "m"),
      events_ops: makeCrud("events", "e"),
      announcements_ops: makeCrud("announcements", "a"),
      finances_ops: makeCrud("finances", "f"),
      resetAll: () => {
        localStorage.removeItem(STORE_KEY);
        setState({
          members: seed.members,
          events: seed.events,
          announcements: seed.announcements,
          finances: seed.finances,
        });
      },
    }),
    [state],
  );

  return <DataContext.Provider value={api}>{children}</DataContext.Provider>;
}

// eslint-disable-next-line react-refresh/only-export-components
export function useData() {
  const ctx = useContext(DataContext);
  if (!ctx) throw new Error("useData must be used within DataProvider");
  return ctx;
}
