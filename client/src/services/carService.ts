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

  async getCarById(id: number | string): Promise<Car> {
    const car = await apiClient.get<Car>(ENDPOINTS.CARS.GET_BY_ID(id));
    return mapCar(car);
  },

  getFeaturedCars(cars: Car[]): Car[] {
    const featuredIds = [7, 8, 11, 14, 4, 18];
    const featured = featuredIds
      .map((id) => cars.find((car) => car.id === id))
      .filter((car): car is Car => car !== undefined);
    return featured.length > 0 ? featured : cars.slice(0, 6);
  },
};
