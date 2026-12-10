// src/hooks/useCars.ts
// Custom Hook: useCars
// Purpose: Reusable hook to fetch cars data with useEffect, handling loading and error states.

import { useState, useEffect } from 'react';
import { carService, Car } from '../services/carService';

export function useCars() {
  const [cars, setCars] = useState<Car[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [errorMessage, setErrorMessage] = useState<string>('');

  // useEffect runs once on mount ([]) to fetch cars asynchronously
  useEffect(() => {
    async function loadCars() {
      setIsLoading(true);
      setErrorMessage('');

      try {
        const data = await carService.fetchAllCars();
        setCars(data);
        setIsLoading(false);
      } catch (error) {
        setErrorMessage('Failed to load car fleet.');
        setIsLoading(false);
      }
    }

    loadCars();
  }, []);

  return { cars, isLoading, errorMessage };
}
