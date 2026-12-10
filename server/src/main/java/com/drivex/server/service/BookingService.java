package com.drivex.server.service;

import com.drivex.server.dto.BookingRequest;
import com.drivex.server.dto.BookingResponse;
import com.drivex.server.entity.Booking;
import com.drivex.server.entity.Car;
import com.drivex.server.entity.Payment;
import com.drivex.server.entity.User;
import com.drivex.server.repository.BookingRepository;
import com.drivex.server.repository.CarRepository;
import com.drivex.server.repository.PaymentRepository;
import com.drivex.server.repository.UserRepository;
import java.time.Duration;
import java.time.LocalDateTime;
import java.util.List;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.server.ResponseStatusException;

@Service
public class BookingService {
    private static final double SECURITY_DEPOSIT = 500;
    private static final List<String> ACTIVE_STATUSES = List.of("Pending", "Accepted");

    private final BookingRepository bookingRepository;
    private final CarRepository carRepository;
    private final UserRepository userRepository;
    private final PaymentRepository paymentRepository;

    public BookingService(
        BookingRepository bookingRepository,
        CarRepository carRepository,
        UserRepository userRepository,
        PaymentRepository paymentRepository
    ) {
        this.bookingRepository = bookingRepository;
        this.carRepository = carRepository;
        this.userRepository = userRepository;
        this.paymentRepository = paymentRepository;
    }

    @Transactional
    public BookingResponse create(BookingRequest request) {
        if (!request.getPickupDate().isBefore(request.getReturnDate())) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Return date must be after pickup date.");
        }
        if (request.getPickupDate().isBefore(LocalDateTime.now())) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Pickup date must be in the future.");
        }

        Car car = carRepository.findByIdForUpdate(request.getCarId())
            .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Car not found."));
        if (!"Available".equalsIgnoreCase(car.getAvailability())) {
            throw new ResponseStatusException(HttpStatus.CONFLICT, "This car is currently unavailable.");
        }
        if (bookingRepository.hasOverlappingBooking(
            car.getId(), ACTIVE_STATUSES, request.getPickupDate(), request.getReturnDate()
        )) {
            throw new ResponseStatusException(HttpStatus.CONFLICT, "This car is already booked for the selected dates.");
        }

        long minutes = Duration.between(request.getPickupDate(), request.getReturnDate()).toMinutes();
        int days = (int) Math.max(1, (minutes + 1439) / 1440);
        double amount = days * car.getPricePerDay();

        Booking booking = new Booking();
        booking.setCar(car);
        if (request.getUserId() != null) {
            User user = userRepository.findById(request.getUserId())
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "User not found."));
            booking.setUser(user);
        }
        booking.setCustomerName(request.getFirstName().trim() + " " + request.getLastName().trim());
        booking.setCustomerEmail(request.getEmail().trim());
        booking.setCustomerPhone(request.getPhone().trim());
        booking.setPickupLocation(request.getPickupLocation());
        booking.setPickupDate(request.getPickupDate());
        booking.setReturnDate(request.getReturnDate());
        booking.setTotalDays(days);
        booking.setTotalAmount(amount);
        booking.setSecurityDeposit(SECURITY_DEPOSIT);
        booking.setBookingStatus("Pending");
        booking = bookingRepository.save(booking);

        Payment payment = new Payment();
        payment.setBooking(booking);
        payment.setAmount(amount + SECURITY_DEPOSIT);
        payment.setPaymentMethod("NOT_PROCESSED");
        payment.setPaymentStatus("PENDING");
        payment = paymentRepository.save(payment);
        return new BookingResponse(booking, payment);
    }

    @Transactional(readOnly = true)
    public List<BookingResponse> findAll() {
        return bookingRepository.findAll().stream().map(this::toResponse).toList();
    }

    @Transactional(readOnly = true)
    public List<BookingResponse> findByUser(Long userId) {
        return bookingRepository.findByUserId(userId).stream().map(this::toResponse).toList();
    }

    @Transactional
    public BookingResponse updateStatus(String externalId, String status) {
        if (!List.of("Accepted", "Rejected", "Completed", "Cancelled").contains(status)) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Invalid booking status.");
        }
        Booking booking = findByExternalId(externalId);
        String previousStatus = booking.getBookingStatus();
        if ("Accepted".equals(status) && !"Available".equalsIgnoreCase(booking.getCar().getAvailability())) {
            throw new ResponseStatusException(HttpStatus.CONFLICT, "This car is currently unavailable.");
        }
        booking.setBookingStatus(status);
        booking = bookingRepository.save(booking);
        updateCarAvailabilityAfterStatusChange(booking, previousStatus, status);
        return toResponse(booking);
    }

    @Transactional
    public BookingResponse cancel(String externalId, Long userId) {
        Booking booking = findByExternalId(externalId);
        if (booking.getUser() == null || !booking.getUser().getId().equals(userId)) {
            throw new ResponseStatusException(HttpStatus.FORBIDDEN, "This booking does not belong to the current user.");
        }
        if (!"Pending".equals(booking.getBookingStatus()) || !booking.getPickupDate().isAfter(LocalDateTime.now())) {
            throw new ResponseStatusException(HttpStatus.CONFLICT, "This booking is no longer eligible for cancellation.");
        }
        booking.setBookingStatus("Cancelled");
        return toResponse(bookingRepository.save(booking));
    }

    @Transactional
    public BookingResponse removeByAdmin(String externalId) {
        Booking booking = findByExternalId(externalId);
        String previousStatus = booking.getBookingStatus();
        booking.setBookingStatus("Cancelled");
        booking = bookingRepository.save(booking);
        updateCarAvailabilityAfterStatusChange(booking, previousStatus, "Cancelled");
        return toResponse(booking);
    }

    @Transactional(readOnly = true)
    public boolean isAvailable(Long carId, LocalDateTime pickupDate, LocalDateTime returnDate) {
        if (!pickupDate.isBefore(returnDate)) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Return date must be after pickup date.");
        }
        if (pickupDate.isBefore(LocalDateTime.now())) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Pickup date must be in the future.");
        }
        Car car = carRepository.findById(carId)
            .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Car not found."));
        return "Available".equalsIgnoreCase(car.getAvailability())
            && !bookingRepository.hasOverlappingBooking(carId, ACTIVE_STATUSES, pickupDate, returnDate);
    }

    private void updateCarAvailabilityAfterStatusChange(Booking booking, String previousStatus, String newStatus) {
        Car car = booking.getCar();
        if ("Accepted".equals(newStatus)) {
            car.setAvailability("Booked");
            carRepository.save(car);
        } else if ("Accepted".equals(previousStatus)
            && bookingRepository.countByCarIdAndBookingStatus(car.getId(), "Accepted") == 0
            && "Booked".equalsIgnoreCase(car.getAvailability())) {
            car.setAvailability("Available");
            carRepository.save(car);
        }
    }

    private Booking findByExternalId(String externalId) {
        String id = externalId.startsWith("BK-") ? externalId.substring(3) : externalId;
        try {
            return bookingRepository.findById(Long.parseLong(id))
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Booking not found."));
        } catch (NumberFormatException exception) {
            throw new ResponseStatusException(HttpStatus.NOT_FOUND, "Booking not found.");
        }
    }

    private BookingResponse toResponse(Booking booking) {
        Payment payment = paymentRepository.findByBookingId(booking.getId()).orElse(null);
        return new BookingResponse(booking, payment);
    }
}
