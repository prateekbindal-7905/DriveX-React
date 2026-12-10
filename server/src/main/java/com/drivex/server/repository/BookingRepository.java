package com.drivex.server.repository;

import com.drivex.server.entity.Booking;
import java.time.LocalDateTime;
import java.util.List;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

public interface BookingRepository extends JpaRepository<Booking, Long> {
    List<Booking> findByUserId(Long userId);
    long countByCarIdAndBookingStatus(Long carId, String bookingStatus);

    @Query("""
        select count(b) > 0 from Booking b
        where b.car.id = :carId
          and b.bookingStatus in :statuses
          and b.pickupDate < :returnDate
          and b.returnDate > :pickupDate
        """)
    boolean hasOverlappingBooking(
        @Param("carId") Long carId,
        @Param("statuses") List<String> statuses,
        @Param("pickupDate") LocalDateTime pickupDate,
        @Param("returnDate") LocalDateTime returnDate
    );
}
