import { useEffect, useState } from 'react';

export function useLocalStorage(key, initialValue, normalize = (value) => value, isEmpty) {
  const [value, setValue] = useState(() => {
    try {
      const saved = localStorage.getItem(key);
      return saved === null ? initialValue : normalize(JSON.parse(saved));
    } catch {
      return initialValue;
    }
  });
  useEffect(() => {
    try {
      if (isEmpty?.(value)) localStorage.removeItem(key);
      else localStorage.setItem(key, JSON.stringify(value));
    } catch {
      // При недоступном хранилище приложение продолжает работать в памяти.
    }
  }, [key, value, isEmpty]);
  return [value, setValue];
}
