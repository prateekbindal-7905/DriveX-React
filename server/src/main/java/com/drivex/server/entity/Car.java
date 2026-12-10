package com.drivex.server.entity;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;

@Entity
@Table(name = "cars")
public class Car {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "car_name", nullable = false)
    private String carName;

    @Column(nullable = false)
    private String brand;

    private String model;

    @Column(nullable = false)
    private String category;

    @Column(name = "price_per_day", nullable = false)
    private double pricePerDay;

    @Column(name = "price_per_hour")
    private double pricePerHour;

    @Column(name = "fuel_type")
    private String fuelType;

    private String transmission;

    @Column(name = "seating_capacity")
    private int seatingCapacity;

    @Column(unique = true)
    private String registration;

    @Column(name = "availability_status", nullable = false)
    private String availability = "Available";

    @Column(length = 500)
    private String image;

    @Column(length = 1000)
    private String features;

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }
    public String getCarName() { return carName; }
    public void setCarName(String carName) { this.carName = carName; }
    public String getBrand() { return brand; }
    public void setBrand(String brand) { this.brand = brand; }
    public String getModel() { return model; }
    public void setModel(String model) { this.model = model; }
    public String getCategory() { return category; }
    public void setCategory(String category) { this.category = category; }
    public double getPricePerDay() { return pricePerDay; }
    public void setPricePerDay(double pricePerDay) { this.pricePerDay = pricePerDay; }
    public double getPricePerHour() { return pricePerHour; }
    public void setPricePerHour(double pricePerHour) { this.pricePerHour = pricePerHour; }
    public String getFuelType() { return fuelType; }
    public void setFuelType(String fuelType) { this.fuelType = fuelType; }
    public String getTransmission() { return transmission; }
    public void setTransmission(String transmission) { this.transmission = transmission; }
    public int getSeatingCapacity() { return seatingCapacity; }
    public void setSeatingCapacity(int seatingCapacity) { this.seatingCapacity = seatingCapacity; }
    public String getRegistration() { return registration; }
    public void setRegistration(String registration) { this.registration = registration; }
    public String getAvailability() { return availability; }
    public void setAvailability(String availability) { this.availability = availability; }
    public String getImage() { return image; }
    public void setImage(String image) { this.image = image; }
    public String getFeatures() { return features; }
    public void setFeatures(String features) { this.features = features; }
}
