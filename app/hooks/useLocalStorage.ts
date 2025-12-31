import { useEffect, useState } from "react";

function useLocalStorage<T>(key: string) {
  const [loading, setLoading] = useState<boolean>(true);
  const [currentValues, setCurrentValues] = useState<T>();

  useEffect(() => {
    setCurrentValues(JSON.parse(localStorage.getItem(key) ?? "{}"));
    setLoading(false);
  }, []);

  const getValues = () => {
    const newCurrentValues: T = JSON.parse(String(localStorage.getItem(key)));

    if (newCurrentValues == "error") return;

    setCurrentValues(newCurrentValues);
  };

  const setValues = (newValue: T) => {
    localStorage.setItem(key, JSON.stringify(newValue));
    getValues();
  };

  return {
    loading,
    currentValues,
    getValues,
    setValues,
  };
}

export default useLocalStorage;
