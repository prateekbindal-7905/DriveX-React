package com.drivex.server.dto;

import com.drivex.server.entity.Booking;
import com.drivex.server.entity.Payment;
import java.time.format.DateTimeFormatter;

public class BookingResponse {
    private static final DateTimeFormatter DATE_FORMAT = DateTimeFormatter.ofPattern("yyyy-MM-dd'T'HH:mm");
    private String id;
    private Long userId;
    private Long carId;
    private String carName;
    private String carCategory;
    private String registration;
    private String pickupLocation;
    private String pickupDate;
    private String returnDate;
    private String firstName;
    private String lastName;
    private String email;
    private String phone;
    private int totalDays;
    private double totalPrice;
    private double securityDeposit;
    private double finalTotal;
    private String status;
    private String paymentStatus;

    public BookingResponse(Booking booking, Payment payment) {
        id = "BK-" + booking.getId();
        userId = booking.getUser() == null ? null : booking.getUser().getId();
        carId = booking.getCar().getId();
        carName = booking.getCar().getCarName();
        carCategory = booking.getCar().getCategory();
        registration = booking.getCar().getRegistration();
        pickupLocation = booking.getPickupLocation();
        pickupDate = booking.getPickupDate().format(DATE_FORMAT);
        returnDate = booking.getReturnDate().format(DATE_FORMAT);
        String[] nameParts = booking.getCustomerName().split(" ", 2);
        firstName = nameParts[0];
        lastName = nameParts.length > 1 ? nameParts[1] : "";
        email = booking.getCustomerEmail();
        phone = booking.getCustomerPhone();
        totalDays = booking.getTotalDays();
        totalPrice = booking.getTotalAmount();
        securityDeposit = booking.getSecurityDeposit();
        finalTotal = totalPrice + securityDeposit;
        status = booking.getBookingStatus();
        paymentStatus = payment == null ? "PENDING" : payment.getPaymentStatus();
    }

    public String getId() { return id; }
    public Long getUserId() { return userId; }
    public Long getCarId() { return carId; }
    public String getCarName() { return carName; }
    public String getCarCategory() { return carCategory; }
    public String getRegistration() { return registration; }
    public String getPickupLocation() { return pickupLocation; }
    public String getPickupDate() { return pickupDate; }
    public String getReturnDate() { return returnDate; }
    public String getFirstName() { return firstName; }
    public String getLastName() { return lastName; }
    public String getEmail() { return email; }
    public String getPhone() { return phone; }
    public int getTotalDays() { return totalDays; }
    public double getTotalPrice() { return totalPrice; }
    public double getSecurityDeposit() { return securityDeposit; }
    public double getFinalTotal() { return finalTotal; }
    public String getStatus() { return status; }
    public String getPaymentStatus() { return paymentStatus; }
}
