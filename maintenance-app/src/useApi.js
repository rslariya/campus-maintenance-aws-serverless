import { useEffect, useState, useCallback } from "react";
import { api } from "./aws";

export function useApi(path, interval = 10000) {
  const [data, setData] = useState(null);
  const [error, setError] = useState("");

  const load = useCallback(async () => {
    try {
      setData(await api(path));
      setError("");
    } catch (e) {
      setError(e.message);
    }
  }, [path]);

  useEffect(() => {
    load();
    const t = setInterval(load, interval);
    return () => clearInterval(t);
  }, [load, interval]);

  return { data, error, reload: load };
}