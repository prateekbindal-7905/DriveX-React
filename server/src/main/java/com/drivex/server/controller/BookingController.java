package com.drivex.server.controller;

import com.drivex.server.dto.BookingRequest;
import com.drivex.server.dto.BookingResponse;
import com.drivex.server.dto.BookingStatusRequest;
import com.drivex.server.service.BookingService;
import jakarta.validation.Valid;
import java.util.List;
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
@RequestMapping("/api/bookings")
public class BookingController {
    private final BookingService bookingService;

    public BookingController(BookingService bookingService) {
        this.bookingService = bookingService;
    }

    @GetMapping
    public List<BookingResponse> getAllBookings() {
        return bookingService.findAll();
    }

    @GetMapping("/user/{userId}")
    public List<BookingResponse> getUserBookings(@PathVariable Long userId) {
        return bookingService.findByUser(userId);
    }

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public BookingResponse createBooking(@Valid @RequestBody BookingRequest request) {
        return bookingService.create(request);
    }

    @PutMapping("/{id}/status")
    public BookingResponse updateStatus(
        @PathVariable String id,
        @Valid @RequestBody BookingStatusRequest request
    ) {
        return bookingService.updateStatus(id, request.getStatus());
    }

    @DeleteMapping("/{id}")
    public BookingResponse cancelBooking(@PathVariable String id, @RequestParam Long userId) {
        return bookingService.cancel(id, userId);
    }

    @DeleteMapping("/{id}/admin")
    public BookingResponse cancelBookingAsAdmin(@PathVariable String id) {
        return bookingService.removeByAdmin(id);
    }
}
