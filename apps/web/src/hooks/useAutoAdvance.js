import { useState, useEffect, useCallback } from 'react';

export function useAutoAdvance(itemCount, intervalMs = 5000) {
  const [currentIndex, setCurrentIndex] = useState(0);

  const goToNext = useCallback(() => {
    setCurrentIndex(prev => (prev + 1) % itemCount);
  }, [itemCount]);

  const goToPrev = useCallback(() => {
    setCurrentIndex(prev => (prev - 1 + itemCount) % itemCount);
  }, [itemCount]);

  useEffect(() => {
    const interval = setInterval(goToNext, intervalMs);
    return () => clearInterval(interval);
  }, [goToNext, intervalMs]);

  return { currentIndex, setCurrentIndex, goToNext, goToPrev };
}
