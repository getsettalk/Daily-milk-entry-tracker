import { useState, useEffect } from 'react';

const STORAGE_KEY = 'milk_vendors';

export default function useVendors() {
  const [vendors, setVendors] = useState(() => {
    try {
      const item = window.localStorage.getItem(STORAGE_KEY);
      return item ? JSON.parse(item) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(vendors));
  }, [vendors]);

  return [vendors, setVendors];
}
