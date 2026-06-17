package com.stylesync.controller;

import com.stylesync.dto.SlotDto;
import com.stylesync.model.Schedule;
import com.stylesync.model.Staff;
import com.stylesync.service.AppointmentService;
import com.stylesync.service.StaffService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.format.annotation.DateTimeFormat;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDate;
import java.util.List;

@RestController
@RequestMapping("/api/staff")
public class StaffController {
    @Autowired private StaffService staffService;
    @Autowired private AppointmentService appointmentService;

    @GetMapping
    public List<Staff> getAllStaff() {
        return staffService.getAllStaff();
    }

    @GetMapping("/{id}")
    public Staff getStaffById(@PathVariable Long id) {
        return staffService.getStaffById(id);
    }

    @PostMapping
    public Staff createStaff(@RequestBody Staff staff) {
        return staffService.createStaff(staff);
    }

    @PutMapping("/{id}")
    public Staff updateStaff(@PathVariable Long id, @RequestBody Staff staff) {
        return staffService.updateStaff(id, staff);
    }

    @DeleteMapping("/{id}")
    public void deleteStaff(@PathVariable Long id) {
        staffService.deleteStaff(id);
    }

    @GetMapping("/{id}/availability")
    public List<SlotDto> getAvailability(
            @PathVariable Long id,
            @RequestParam @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate date,
            @RequestParam Long serviceId) {
        return appointmentService.getAvailableSlots(id, date, serviceId);
    }

    @GetMapping("/{id}/schedule")
    public List<Schedule> getStaffSchedule(@PathVariable Long id) {
        return staffService.getStaffSchedule(id);
    }

    @PostMapping("/{id}/schedule")
    public List<Schedule> updateStaffSchedule(@PathVariable Long id, @RequestBody List<Schedule> schedules) {
        return staffService.updateStaffSchedule(id, schedules);
    }
}
