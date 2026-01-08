import { useEffect, useState } from "react";

export const useRotatingValue = <T,>(values: readonly T[], interval: number) => {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const id = setInterval(() => setIndex(i => (i + 1) % values.length), interval);
    return () => clearInterval(id);
  }, [values, interval]);

  return values[index];
};