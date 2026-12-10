package com.drivex.server.controller;

import com.drivex.server.dto.PaymentResponse;
import com.drivex.server.repository.PaymentRepository;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.server.ResponseStatusException;

@RestController
@RequestMapping("/api/payments")
public class PaymentController {
    private final PaymentRepository paymentRepository;

    public PaymentController(PaymentRepository paymentRepository) {
        this.paymentRepository = paymentRepository;
    }

    @GetMapping("/booking/{bookingId}")
    public PaymentResponse getForBooking(@PathVariable String bookingId) {
        String numericId = bookingId.startsWith("BK-") ? bookingId.substring(3) : bookingId;
        Long id;
        try {
            id = Long.parseLong(numericId);
        } catch (NumberFormatException exception) {
            throw new ResponseStatusException(HttpStatus.NOT_FOUND, "Payment record not found.");
        }
        return paymentRepository.findByBookingId(id)
            .map(PaymentResponse::new)
            .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Payment record not found."));
    }
}
