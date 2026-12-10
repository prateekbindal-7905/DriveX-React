package com.drivex.server.config;

import com.drivex.server.entity.Car;
import com.drivex.server.repository.CarRepository;
import java.util.ArrayList;
import java.util.List;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;

@Component
public class CarDataInitializer implements CommandLineRunner {
    private final CarRepository carRepository;

    public CarDataInitializer(CarRepository carRepository) {
        this.carRepository = carRepository;
    }

    @Override
    public void run(String... args) {
        if (carRepository.count() > 0) {
            return;
        }

        List<Car> cars = new ArrayList<>();
        add(cars, 1, "Mercedes-Benz S-Class", "Mercedes", "Luxury", "DX-101-MB", "Petrol", "Automatic", 5, 25, 200, "mercedes-s.jpg", "Leather Seats", "Sunroof", "Cruise Control", "Bluetooth", "Backup Camera", "GPS Navigation");
        add(cars, 2, "BMW M4 Competition", "BMW", "Sports", "DX-204-BM", "Petrol", "Automatic", 4, 30, 250, "bmw-m4.jpg", "Sport Exhaust", "Carbon Fiber Trim", "Heated Seats", "Apple CarPlay", "Premium Audio");
        add(cars, 3, "Audi Q8", "Audi", "SUV", "DX-308-AU", "Diesel", "Automatic", 5, 22, 180, "audi-q8.jpg", "All-Wheel Drive", "Panoramic Roof", "Third Row Seating", "Blind Spot Monitor", "Touchscreen Display");
        add(cars, 4, "Tesla Model 3", "Tesla", "Electric", "DX-412-TS", "Electric", "Automatic", 5, 18, 150, "tesla-model3.jpg", "Autopilot", "Long Range Battery", "Glass Roof", "Premium Connectivity", "Sentry Mode");
        add(cars, 5, "Porsche 911 Carrera", "Porsche", "Sports", "DX-509-PR", "Petrol", "Automatic", 2, 40, 350, "porsche-911.jpg", "Launch Control", "Sport Chrono Package", "Bose Surround Sound", "Adaptive Suspension");
        add(cars, 6, "Range Rover Sport", "Land Rover", "SUV", "DX-615-LR", "Diesel", "Automatic", 5, 28, 220, "range-rover-sport.jpg", "Air Suspension", "Off-Road Pack", "Meridian Audio", "Heated Steering Wheel", "Cooler Box");
        add(cars, 7, "Maruti Suzuki Swift", "Maruti Suzuki", "Budget", "DX-701-MS", "Petrol", "Manual", 5, 5, 40, "swift.jpg", "Great Mileage", "Touchscreen Audio", "Dual Airbags", "USB Charging", "Compact City Drive");
        add(cars, 8, "Hyundai Grand i10 Nios", "Hyundai", "Budget", "DX-702-HY", "Petrol", "Automatic", 5, 5, 38, "grand-i10-nios.jpg", "Rear AC Vents", "Wireless Charging", "Apple CarPlay", "Keyless Entry", "ABS & EBD");
        add(cars, 9, "Tata Tiago", "Tata", "Budget", "DX-703-TT", "Petrol", "Manual", 5, 4, 35, "tiago.jpg", "4-Star Safety Rating", "Harman Audio", "Digital Cluster", "Power Windows", "Fuel Efficient");
        add(cars, 10, "Maruti Baleno", "Maruti Suzuki", "Budget", "DX-704-MS", "Petrol", "Automatic", 5, 6, 48, "baleno.jpg", "360 View Camera", "Head-Up Display", "SmartPlay Pro+", "Auto Climate Control", "Cruise Control");
        add(cars, 11, "Honda City", "Honda", "Sedan", "DX-801-HN", "Petrol", "Automatic", 5, 10, 75, "honda-city.jpg", "Sunroof", "LaneWatch Camera", "Leather Upholstery", "Cruise Control", "Spacious Boot");
        add(cars, 12, "Hyundai Verna", "Hyundai", "Sedan", "DX-802-HY", "Petrol", "Automatic", 5, 10, 78, "verna.jpg", "Ventilated Seats", "Bose Sound System", "Electric Sunroof", "Wireless Charger", "Rear Camera");
        add(cars, 13, "Maruti Ciaz", "Maruti Suzuki", "Sedan", "DX-803-MS", "Petrol", "Manual", 5, 9, 68, "ciaz.jpg", "Extra Legroom", "Projector Headlamps", "Cruise Control", "Rear Sunshade", "Smart Hybrid");
        add(cars, 14, "Hyundai Creta", "Hyundai", "SUV", "DX-901-HY", "Diesel", "Automatic", 5, 13, 105, "creta.jpg", "Panoramic Sunroof", "Ventilated Front Seats", "10.25-inch Infotainment", "Drive Modes", "Hill Assist");
        add(cars, 15, "Kia Seltos", "Kia", "SUV", "DX-902-KA", "Petrol", "Automatic", 5, 14, 110, "seltos.jpg", "Dual-Zone Climate", "Bose 8-Speaker Audio", "360 Camera", "Smart Air Purifier", "LED Headlamps");
        add(cars, 16, "Tata Nexon", "Tata", "SUV", "DX-903-TT", "Petrol", "Automatic", 5, 12, 95, "nexon.jpg", "5-Star GNCAP Safety", "Electric Sunroof", "Multi-Drive Modes", "JBL Audio", "High Ground Clearance");
        add(cars, 17, "Mahindra Thar", "Mahindra", "SUV", "DX-904-MH", "Diesel", "Manual", 4, 15, 120, "thar.jpg", "4x4 Drivetrain", "Convertible / Hard Top", "All-Terrain Tires", "Adventure Ready", "Cruise Control");
        add(cars, 18, "BMW 5 Series", "BMW", "Luxury", "DX-510-BM", "Petrol", "Automatic", 5, 23, 190, "bmw-5-series.jpg", "Dakota Leather", "Ambient Lighting", "Gesture Control", "Harman Kardon Audio", "Parking Assistant");
        add(cars, 19, "Mercedes-Benz E-Class", "Mercedes", "Luxury", "DX-511-MB", "Diesel", "Automatic", 5, 24, 195, "mercedes-e.jpg", "Executive Rear Seats", "MBUX Cockpit", "Panoramic Sunroof", "Burmester Sound", "Air Body Control");
        add(cars, 20, "Audi A6", "Audi", "Luxury", "DX-512-AU", "Petrol", "Automatic", 5, 22, 185, "audi-a6.jpg", "Virtual Cockpit", "Matrix LED Lights", "4-Zone Climate Control", "Bang & Olufsen Audio", "MMI Navigation");
        add(cars, 21, "Range Rover", "Land Rover", "Luxury", "DX-513-LR", "Diesel", "Automatic", 5, 32, 260, "range-rover.jpg", "Executive Seating", "Terrain Response 2", "Meridian Signature Audio", "Electronic Air Suspension", "Soft-Close Doors");
        carRepository.saveAll(cars);
    }

    private void add(
        List<Car> cars, long id, String name, String brand, String category, String registration,
        String fuel, String transmission, int seats, double hourly, double daily, String image,
        String... features
    ) {
        Car car = new Car();
        car.setCarName(name);
        car.setModel(name);
        car.setBrand(brand);
        car.setCategory(category);
        car.setRegistration(registration);
        car.setAvailability(id == 2 ? "Booked" : id == 5 ? "Maintenance" : "Available");
        car.setFuelType(fuel);
        car.setTransmission(transmission);
        car.setSeatingCapacity(seats);
        car.setPricePerHour(hourly);
        car.setPricePerDay(daily);
        car.setImage("/images/cars/" + image);
        car.setFeatures(String.join(",", features));
        cars.add(car);
    }
}
