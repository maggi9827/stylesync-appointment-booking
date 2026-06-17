package com.stylesync.repository;

import com.stylesync.model.Appointment;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.time.LocalDateTime;
import java.util.List;

@Repository
public interface AppointmentRepository extends JpaRepository<Appointment, Long> {
    List<Appointment> findByStaffIdAndStartTimeBetweenAndStatus(Long staffId, LocalDateTime start, LocalDateTime end, String status);
}
