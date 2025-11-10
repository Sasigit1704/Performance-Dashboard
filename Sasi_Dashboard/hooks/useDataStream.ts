'use client';
import { useEffect, useState } from 'react';
import { DataPoint } from '../lib/types';

export function useDataStream(interval = 100) {
  const [data, setData] = useState<DataPoint[]>([]);
  useEffect(() => {
    const start = Date.now();
    const timer = setInterval(() => {
      const newPoint = {
        timestamp: Date.now() - start,
        value: Math.sin(Date.now() / 300) * 50 + 50
      };
      setData(p => [...p.slice(-9999), newPoint]);
    }, interval);
    return () => clearInterval(timer);
  }, [interval]);
  return data;
}
