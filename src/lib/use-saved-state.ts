// Like useState, but the value survives a refresh until the tab is closed.
import { useEffect, useState, type Dispatch, type SetStateAction } from "react";

export function useSavedState<Value>(key: string, initial: Value): [Value, Dispatch<SetStateAction<Value>>] {
  const [value, setValue] = useState<Value>(() => {
    try {
      const saved = sessionStorage.getItem(key);
      return saved ? (JSON.parse(saved) as Value) : initial;
    } catch {
      return initial;
    }
  });
  useEffect(() => {
    try {
      sessionStorage.setItem(key, JSON.stringify(value));
    } catch {
      // Private windows can refuse storage. Tono still works, it just forgets on refresh.
    }
  }, [key, value]);
  return [value, setValue];
}
