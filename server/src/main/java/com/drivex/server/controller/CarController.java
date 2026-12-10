package com.drivex.server.controller;

import com.drivex.server.dto.CarRequest;
import com.drivex.server.dto.CarResponse;
import com.drivex.server.service.BookingService;
import com.drivex.server.service.CarService;
import jakarta.validation.Valid;
import java.time.LocalDateTime;
import java.util.List;
import java.util.Map;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.ResponseStatus;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/cars")
public class CarController {
    private final CarService carService;
    private final BookingService bookingService;

    public CarController(CarService carService, BookingService bookingService) {
        this.carService = carService;
        this.bookingService = bookingService;
    }

    @GetMapping
    public List<CarResponse> getAllCars() {
        return carService.findAll().stream().map(CarResponse::new).toList();
    }

    @GetMapping("/{id}")
    public CarResponse getCar(@PathVariable Long id) {
        return new CarResponse(carService.findById(id));
    }

    @GetMapping("/{id}/availability")
    public Map<String, Boolean> checkAvailability(
        @PathVariable Long id,
        @RequestParam LocalDateTime pickupDate,
        @RequestParam LocalDateTime returnDate
    ) {
        return Map.of("available", bookingService.isAvailable(id, pickupDate, returnDate));
    }

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public CarResponse addCar(@Valid @RequestBody CarRequest request) {
        return new CarResponse(carService.save(request));
    }

    @PutMapping("/{id}")
    public CarResponse updateCar(@PathVariable Long id, @Valid @RequestBody CarRequest request) {
        return new CarResponse(carService.update(id, request));
    }

    @PutMapping("/{id}/availability")
    public CarResponse updateAvailability(@PathVariable Long id, @RequestBody Map<String, String> request) {
        return new CarResponse(carService.updateAvailability(id, request.get("availability")));
    }

    @DeleteMapping("/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void deleteCar(@PathVariable Long id) {
        carService.delete(id);
    }
}
