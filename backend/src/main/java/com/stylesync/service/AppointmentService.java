package com.stylesync.service;

import com.stylesync.dto.BookingRequest;
import com.stylesync.dto.SlotDto;
import com.stylesync.model.Appointment;
import com.stylesync.model.BookingSession;
import com.stylesync.model.Schedule;
import com.stylesync.model.Service;
import com.stylesync.repository.AppointmentRepository;
import com.stylesync.repository.BookingSessionRepository;
import com.stylesync.repository.ScheduleRepository;
import com.stylesync.repository.ServiceRepository;
import org.springframework.beans.factory.annotation.Autowired;

import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.Collections;
import java.util.List;

@org.springframework.stereotype.Service
public class AppointmentService {

    @Autowired private AppointmentRepository appointmentRepository;
    @Autowired private ScheduleRepository scheduleRepository;
    @Autowired private ServiceRepository serviceRepository;
    @Autowired private BookingSessionRepository sessionRepository;

    public List<SlotDto> getAvailableSlots(Long staffId, LocalDate date, Long serviceId) {
        Service service = serviceRepository.findById(serviceId).orElseThrow();
        int duration = service.getDurationMinutes();

        List<Schedule> schedules = scheduleRepository.findByStaffIdAndDayOfWeek(staffId, date.getDayOfWeek());
        if (schedules.isEmpty()) return Collections.emptyList();

        List<Appointment> booked = appointmentRepository.findByStaffIdAndStartTimeBetweenAndStatus(
                staffId, date.atStartOfDay(), date.plusDays(1).atStartOfDay(), "BOOKED"
        );

        List<SlotDto> availableSlots = new ArrayList<>();
        for (Schedule sched : schedules) {
            LocalDateTime currentStart = date.atTime(sched.getStartTime());
            LocalDateTime shiftEnd = date.atTime(sched.getEndTime());

            while (!currentStart.plusMinutes(duration).isAfter(shiftEnd)) {
                LocalDateTime currentEnd = currentStart.plusMinutes(duration);

                boolean conflict = false;
                for (Appointment appt : booked) {
                    if (currentStart.isBefore(appt.getEndTime()) && currentEnd.isAfter(appt.getStartTime())) {
                        conflict = true;
                        break;
                    }
                }

                if (!conflict && currentStart.isAfter(LocalDateTime.now())) {
                    availableSlots.add(new SlotDto(currentStart, currentEnd));
                }

                currentStart = currentStart.plusMinutes(duration);
            }
        }
        return availableSlots;
    }

    public Appointment bookAppointment(BookingRequest req) {
        Service service = serviceRepository.findById(req.getServiceId()).orElseThrow();

        Appointment appt = new Appointment();
        appt.setServiceId(req.getServiceId());
        appt.setStaffId(req.getStaffId());
        appt.setCustomerName(req.getCustomerName());
        appt.setCustomerEmail(req.getCustomerEmail());
        appt.setCustomerPhone(req.getCustomerPhone());
        appt.setStartTime(req.getStartTime());
        appt.setEndTime(req.getStartTime().plusMinutes(service.getDurationMinutes()));
        appt.setStatus("BOOKED");

        Appointment saved = appointmentRepository.save(appt);

        if (req.getSessionId() != null) {
            sessionRepository.findById(req.getSessionId()).ifPresent(session -> {
                session.setCompletedAt(LocalDateTime.now());
                session.setStatus("COMPLETED");
                sessionRepository.save(session);
            });
        }

        return saved;
    }

    public List<Appointment> getAllAppointments() {
        return appointmentRepository.findAll();
    }

    public void cancelAppointment(Long id) {
        Appointment appt = appointmentRepository.findById(id).orElseThrow();
        appt.setStatus("CANCELLED");
        appointmentRepository.save(appt);
    }
}
