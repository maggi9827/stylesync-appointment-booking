package com.stylesync.controller;

import com.stylesync.model.Appointment;
import com.stylesync.model.BookingSession;
import com.stylesync.service.AppointmentService;
import com.stylesync.repository.BookingSessionRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.time.Duration;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;

@RestController
@RequestMapping("/api/dashboard")
public class DashboardController {
    @Autowired private AppointmentService appointmentService;
    @Autowired private BookingSessionRepository sessionRepository;

    @GetMapping("/stats")
    public Map<String, Object> getStats() {
        List<Appointment> all = appointmentService.getAllAppointments();
        List<BookingSession> sessions = sessionRepository.findAll();
        
        Map<Long, Long> bookingsPerService = all.stream()
            .collect(Collectors.groupingBy(Appointment::getServiceId, Collectors.counting()));
            
        Map<String, Long> bookingsPerDay = all.stream()
            .collect(Collectors.groupingBy(a -> a.getStartTime().getDayOfWeek().name(), Collectors.counting()));

        Map<Integer, Long> bookingsPerHour = all.stream()
            .collect(Collectors.groupingBy(a -> a.getStartTime().getHour(), Collectors.counting()));

        long abandonedAttempts = sessions.stream().filter(s -> "STARTED".equals(s.getStatus())).count();
        
        List<BookingSession> completedSessions = sessions.stream()
            .filter(s -> "COMPLETED".equals(s.getStatus()) && s.getCompletedAt() != null)
            .toList();
            
        double avgSeconds = completedSessions.stream()
            .mapToLong(s -> Duration.between(s.getStartedAt(), s.getCompletedAt()).getSeconds())
            .average().orElse(0.0);

        Map<String, Object> stats = new HashMap<>();
        stats.put("totalBookings", all.size());
        stats.put("bookingsPerService", bookingsPerService);
        stats.put("bookingsPerDay", bookingsPerDay);
        stats.put("bookingsPerHour", bookingsPerHour);
        stats.put("abandonedAttempts", abandonedAttempts);
        stats.put("avgTimeToBookSeconds", avgSeconds);
        return stats;
    }
}
