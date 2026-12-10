package com.drivex.server;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertFalse;
import static org.junit.jupiter.api.Assertions.assertThrows;
import static org.junit.jupiter.api.Assertions.assertTrue;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.ArgumentMatchers.anyList;
import static org.mockito.ArgumentMatchers.anyLong;
import static org.mockito.ArgumentMatchers.anyString;
import static org.mockito.Mockito.never;
import static org.mockito.Mockito.verify;
import static org.mockito.Mockito.when;

import com.drivex.server.dto.BookingRequest;
import com.drivex.server.dto.BookingResponse;
import com.drivex.server.dto.ProfileUpdateRequest;
import com.drivex.server.dto.UserRequest;
import com.drivex.server.entity.Booking;
import com.drivex.server.entity.Car;
import com.drivex.server.entity.Payment;
import com.drivex.server.entity.User;
import com.drivex.server.repository.BookingRepository;
import com.drivex.server.repository.CarRepository;
import com.drivex.server.repository.PaymentRepository;
import com.drivex.server.repository.UserRepository;
import com.drivex.server.service.AuthService;
import com.drivex.server.service.BookingService;
import jakarta.validation.Validation;
import java.time.LocalDateTime;
import java.time.LocalDate;
import java.util.Optional;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.springframework.web.server.ResponseStatusException;

class ServerApplicationTests {
    private BookingRepository bookingRepository;
    private CarRepository carRepository;
    private UserRepository userRepository;
    private PaymentRepository paymentRepository;
    private BookingService bookingService;

    @BeforeEach
    void setUp() {
        bookingRepository = org.mockito.Mockito.mock(BookingRepository.class);
        carRepository = org.mockito.Mockito.mock(CarRepository.class);
        userRepository = org.mockito.Mockito.mock(UserRepository.class);
        paymentRepository = org.mockito.Mockito.mock(PaymentRepository.class);
        bookingService = new BookingService(
            bookingRepository, carRepository, userRepository, paymentRepository
        );
    }

    @Test
    void bookingUsesServerPriceAndKeepsPaymentPending() {
        Car car = new Car();
        car.setId(12L);
        car.setCarName("Test Car");
        car.setCategory("Sedan");
        car.setRegistration("DX-12");
        car.setPricePerDay(100);
        when(carRepository.findByIdForUpdate(12L)).thenReturn(Optional.of(car));
        when(bookingRepository.hasOverlappingBooking(anyLong(), anyList(), any(), any())).thenReturn(false);
        when(bookingRepository.save(any(Booking.class))).thenAnswer(invocation -> {
            Booking booking = invocation.getArgument(0);
            booking.setId(5L);
            return booking;
        });
        when(paymentRepository.save(any(Payment.class))).thenAnswer(invocation -> invocation.getArgument(0));

        BookingResponse result = bookingService.create(bookingRequest());

        assertEquals(2, result.getTotalDays());
        assertEquals(200, result.getTotalPrice());
        assertEquals(700, result.getFinalTotal());
        assertEquals("PENDING", result.getPaymentStatus());
    }

    @Test
    void overlappingBookingIsRejectedBeforeSaving() {
        Car car = new Car();
        car.setId(12L);
        car.setPricePerDay(100);
        when(carRepository.findByIdForUpdate(12L)).thenReturn(Optional.of(car));
        when(bookingRepository.hasOverlappingBooking(anyLong(), anyList(), any(), any())).thenReturn(true);

        assertThrows(ResponseStatusException.class, () -> bookingService.create(bookingRequest()));
        verify(bookingRepository, never()).save(any(Booking.class));
    }

    @Test
    void registrationStoresAHashAndLoginChecksTheOriginalPassword() {
        UserRepository users = org.mockito.Mockito.mock(UserRepository.class);
        when(users.existsByEmailIgnoreCase(anyString())).thenReturn(false);
        when(users.existsByUsernameIgnoreCase(anyString())).thenReturn(false);
        when(users.save(any(User.class))).thenAnswer(invocation -> {
            User saved = invocation.getArgument(0);
            saved.setId(2L);
            return saved;
        });
        AuthService authService = new AuthService(users);
        UserRequest request = validUserRequest();

        User registered = authService.register(request);
        assertFalse(registered.getPassword().equals("secret123"));
        assertTrue(registered.getPassword().startsWith("$2"));
        when(users.findByEmailIgnoreCase("driver@example.com")).thenReturn(Optional.of(registered));
        assertEquals(registered, authService.login("driver@example.com", "secret123"));
        assertThrows(ResponseStatusException.class, () -> authService.login("driver@example.com", "wrong"));
    }

    @Test
    void registrationRejectsAnExistingUsername() {
        when(userRepository.existsByEmailIgnoreCase("driver@example.com")).thenReturn(false);
        when(userRepository.existsByUsernameIgnoreCase("driver")).thenReturn(true);

        assertThrows(ResponseStatusException.class, () -> new AuthService(userRepository).register(validUserRequest()));
        verify(userRepository, never()).save(any(User.class));
    }

    @Test
    void registrationRequiresAtLeastEightPasswordCharacters() {
        UserRequest request = validUserRequest();
        request.setPassword("short7");

        try (var validatorFactory = Validation.buildDefaultValidatorFactory()) {
            boolean hasPasswordLengthError = validatorFactory.getValidator().validate(request).stream()
                .anyMatch(error -> "password".equals(error.getPropertyPath().toString()));
            assertTrue(hasPasswordLengthError);
        }
    }

    @Test
    void registeredUserCountComesFromTheUserRepository() {
        when(userRepository.count()).thenReturn(4L);

        assertEquals(4L, new AuthService(userRepository).getRegisteredUserCount());
        verify(userRepository).count();
    }

    @Test
    void profileUpdateSavesDetailsAndRejectsDuplicateUsername() {
        User user = new User();
        user.setId(8L);
        user.setUsername("driver");
        when(userRepository.findById(8L)).thenReturn(Optional.of(user));
        when(userRepository.existsByUsernameIgnoreCase("other")).thenReturn(true);

        ProfileUpdateRequest duplicateRequest = new ProfileUpdateRequest();
        duplicateRequest.setUsername("other");
        assertThrows(ResponseStatusException.class,
            () -> new AuthService(userRepository).updateProfile(8L, duplicateRequest));
        verify(userRepository, never()).save(any(User.class));

        when(userRepository.existsByUsernameIgnoreCase("driver")).thenReturn(false);
        ProfileUpdateRequest request = new ProfileUpdateRequest();
        request.setFullName("Updated Driver");
        request.setUsername("driver");
        request.setPhoneNumber("+1 555 123 4567");
        request.setDob(LocalDate.now().minusYears(28).toString());
        request.setGender("Other");

        when(userRepository.save(any(User.class))).thenAnswer(invocation -> invocation.getArgument(0));
        User updated = new AuthService(userRepository).updateProfile(8L, request);
        assertEquals("Updated Driver", updated.getFullName());
        assertEquals("+1 555 123 4567", updated.getPhoneNumber());
        assertEquals("Other", updated.getGender());
        verify(userRepository).save(user);
    }

    private UserRequest validUserRequest() {
        UserRequest request = new UserRequest();
        request.setFullName("Test Driver");
        request.setEmail("driver@example.com");
        request.setPassword("secret123");
        request.setUsername("driver");
        request.setPhoneNumber("+1 555 123 4567");
        request.setDob(LocalDate.now().minusYears(30).toString());
        request.setGender("Other");
        return request;
    }

    private BookingRequest bookingRequest() {
        BookingRequest request = new BookingRequest();
        request.setCarId(12L);
        request.setPickupLocation("airport");
        request.setPickupDate(LocalDateTime.now().plusDays(2));
        request.setReturnDate(request.getPickupDate().plusDays(1).plusMinutes(30));
        request.setFirstName("Test");
        request.setLastName("Driver");
        request.setEmail("driver@example.com");
        request.setPhone("1234567890");
        return request;
    }
}
