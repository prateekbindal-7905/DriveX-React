package com.drivex.server.dto;

import com.drivex.server.entity.Payment;

public class PaymentResponse {
    private Long id;
    private String bookingId;
    private double amount;
    private String paymentMethod;
    private String paymentStatus;
    private String transactionId;

    public PaymentResponse(Payment payment) {
        id = payment.getId();
        bookingId = "BK-" + payment.getBooking().getId();
        amount = payment.getAmount();
        paymentMethod = payment.getPaymentMethod();
        paymentStatus = payment.getPaymentStatus();
        transactionId = payment.getTransactionId();
    }

    public Long getId() { return id; }
    public String getBookingId() { return bookingId; }
    public double getAmount() { return amount; }
    public String getPaymentMethod() { return paymentMethod; }
    public String getPaymentStatus() { return paymentStatus; }
    public String getTransactionId() { return transactionId; }
}
