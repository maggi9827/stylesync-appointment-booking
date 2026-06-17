package com.stylesync.service;

import com.stylesync.model.Schedule;
import com.stylesync.model.Staff;
import com.stylesync.repository.ScheduleRepository;
import com.stylesync.repository.StaffRepository;
import org.springframework.beans.factory.annotation.Autowired;

import java.util.List;

@org.springframework.stereotype.Service
public class StaffService {
    @Autowired
    private StaffRepository staffRepository;

    @Autowired
    private ScheduleRepository scheduleRepository;

    public List<Staff> getAllStaff() {
        return staffRepository.findAll();
    }

    public Staff getStaffById(Long id) {
        return staffRepository.findById(id).orElseThrow();
    }

    public Staff createStaff(Staff staff) {
        return staffRepository.save(staff);
    }

    public Staff updateStaff(Long id, Staff staffDetails) {
        Staff staff = staffRepository.findById(id).orElseThrow();
        staff.setName(staffDetails.getName());
        staff.setRole(staffDetails.getRole());
        staff.setBio(staffDetails.getBio());
        staff.setServiceIds(staffDetails.getServiceIds());
        return staffRepository.save(staff);
    }

    public void deleteStaff(Long id) {
        staffRepository.deleteById(id);
    }

    public List<Schedule> getStaffSchedule(Long staffId) {
        return scheduleRepository.findAll().stream().filter(s -> s.getStaffId().equals(staffId)).toList();
    }

    public List<Schedule> updateStaffSchedule(Long staffId, List<Schedule> newSchedules) {
        List<Schedule> existing = getStaffSchedule(staffId);
        scheduleRepository.deleteAll(existing);
        for(Schedule s : newSchedules) {
            s.setStaffId(staffId);
        }
        return scheduleRepository.saveAll(newSchedules);
    }
}
