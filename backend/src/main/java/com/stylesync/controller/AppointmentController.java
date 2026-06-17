package com.stylesync.controller;

import com.stylesync.dto.BookingRequest;
import com.stylesync.model.Appointment;
import com.stylesync.service.AppointmentService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/appointments")
public class AppointmentController {
    @Autowired private AppointmentService appointmentService;

    @PostMapping
    public Appointment book(@RequestBody BookingRequest request) {
        return appointmentService.bookAppointment(request);
    }

    @GetMapping
    public List<Appointment> getAll() {
        return appointmentService.getAllAppointments();
    }

    @GetMapping("/{id}")
    public Appointment getById(@PathVariable Long id) {
        return appointmentService.getAllAppointments().stream()
                .filter(a -> a.getId().equals(id))
                .findFirst().orElseThrow();
    }

    @DeleteMapping("/{id}")
    public void cancel(@PathVariable Long id) {
        appointmentService.cancelAppointment(id);
    }
}
