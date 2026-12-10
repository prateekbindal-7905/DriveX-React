import { apiClient } from '../API/api';
import { API_ORIGIN, ENDPOINTS } from '../API/endpoints';
import fallbackCarImg from '../assets/images/cars/car-fallback.svg';

export type CarAvailability = 'Available' | 'Maintenance' | 'Booked';

export interface Car {
  id: number;
  name: string;
  brand: string;
  type: string;
  registration: string;
  availability: CarAvailability;
  fuel: string;
  transmission: string;
  seats: number;
  pricePerHour: number;
  pricePerDay: number;
  image: string;
  features: string[];
}

export const CAR_FALLBACK_IMAGE = fallbackCarImg;

function mapCar(car: Car): Car {
  return {
    ...car,
    image: car.image?.startsWith('/') ? `${API_ORIGIN}${car.image}` : car.image || CAR_FALLBACK_IMAGE,
    features: Array.isArray(car.features) ? car.features : [],
  };
}

export const carService = {
  async fetchAllCars(): Promise<Car[]> {
    const cars = await apiClient.get<Car[]>(ENDPOINTS.CARS.GET_ALL);
    return cars.map(mapCar);
  },

  async addCar(car: Omit<Car, 'id'>): Promise<Car> {
    const saved = await apiClient.post<Car>(ENDPOINTS.CARS.GET_ALL, car);
    return mapCar(saved);
  },

  async updateAvailability(id: number, availability: CarAvailability): Promise<Car> {
    const updated = await apiClient.put<Car>(ENDPOINTS.CARS.AVAILABILITY(id), { availability });
    return mapCar(updated);
  },
};
