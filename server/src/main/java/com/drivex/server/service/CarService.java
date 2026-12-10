package com.drivex.server.service;

import com.drivex.server.dto.CarRequest;
import com.drivex.server.entity.Car;
import com.drivex.server.repository.CarRepository;
import java.util.List;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;

@Service
public class CarService {
    private final CarRepository carRepository;

    public CarService(CarRepository carRepository) {
        this.carRepository = carRepository;
    }

    public List<Car> findAll() {
        return carRepository.findAll();
    }

    public Car findById(Long id) {
        return carRepository.findById(id)
            .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Car not found."));
    }

    public Car save(CarRequest request) {
        return carRepository.save(copyRequest(new Car(), request));
    }

    public Car update(Long id, CarRequest request) {
        return carRepository.save(copyRequest(findById(id), request));
    }

    public Car updateAvailability(Long id, String availability) {
        if (availability == null || !List.of("Available", "Booked", "Maintenance").contains(availability)) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Invalid car availability status.");
        }
        Car car = findById(id);
        car.setAvailability(availability);
        return carRepository.save(car);
    }

    public void delete(Long id) {
        carRepository.delete(findById(id));
    }

    private Car copyRequest(Car car, CarRequest request) {
        car.setCarName(request.getName().trim());
        car.setModel(request.getName().trim());
        car.setBrand(request.getBrand().trim());
        car.setCategory(request.getType());
        car.setRegistration(request.getRegistration());
        car.setAvailability(request.getAvailability() == null ? "Available" : request.getAvailability());
        car.setFuelType(request.getFuel());
        car.setTransmission(request.getTransmission());
        car.setSeatingCapacity(request.getSeats());
        car.setPricePerDay(request.getPricePerDay());
        car.setPricePerHour(request.getPricePerHour());
        String image = request.getImage() == null ? "" : request.getImage().trim();
        car.setImage(image.startsWith("/images/") || image.startsWith("http://") || image.startsWith("https://")
            ? image
            : "/images/cars/car-fallback.svg");
        car.setFeatures(request.getFeatures() == null ? "" : String.join(",", request.getFeatures()));
        return car;
    }
}
