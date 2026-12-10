package com.drivex.server.dto;

import com.drivex.server.entity.Car;
import java.util.Arrays;
import java.util.List;

public class CarResponse {
    private Long id;
    private String name;
    private String brand;
    private String type;
    private String registration;
    private String availability;
    private String fuel;
    private String transmission;
    private int seats;
    private double pricePerHour;
    private double pricePerDay;
    private String image;
    private List<String> features;

    public CarResponse(Car car) {
        id = car.getId();
        name = car.getCarName();
        brand = car.getBrand();
        type = car.getCategory();
        registration = car.getRegistration();
        availability = car.getAvailability();
        fuel = car.getFuelType();
        transmission = car.getTransmission();
        seats = car.getSeatingCapacity();
        pricePerHour = car.getPricePerHour();
        pricePerDay = car.getPricePerDay();
        image = car.getImage();
        features = car.getFeatures() == null || car.getFeatures().isBlank()
            ? List.of()
            : Arrays.asList(car.getFeatures().split(","));
    }

    public Long getId() { return id; }
    public String getName() { return name; }
    public String getBrand() { return brand; }
    public String getType() { return type; }
    public String getRegistration() { return registration; }
    public String getAvailability() { return availability; }
    public String getFuel() { return fuel; }
    public String getTransmission() { return transmission; }
    public int getSeats() { return seats; }
    public double getPricePerHour() { return pricePerHour; }
    public double getPricePerDay() { return pricePerDay; }
    public String getImage() { return image; }
    public List<String> getFeatures() { return features; }
}
