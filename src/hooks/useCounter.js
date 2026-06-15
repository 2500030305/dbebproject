import { useState, useEffect } from 'react';

export function useCounter(target, duration = 1500, start = 0) {
  const [count, setCount] = useState(start);

  useEffect(() => {
    if (target === 0) return;
    const steps = 60;
    const stepTime = duration / steps;
    const increment = (target - start) / steps;
    let current = start;
    let step = 0;

    const timer = setInterval(() => {
      step++;
      current += increment;
      if (step >= steps) {
        setCount(target);
        clearInterval(timer);
      } else {
        setCount(Math.floor(current));
      }
    }, stepTime);

    return () => clearInterval(timer);
  }, [target, duration, start]);

  return count;
}
