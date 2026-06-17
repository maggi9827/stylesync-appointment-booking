package com.stylesync.repository;

import com.stylesync.model.Schedule;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.time.DayOfWeek;
import java.util.List;

@Repository
public interface ScheduleRepository extends JpaRepository<Schedule, Long> {
    List<Schedule> findByStaffIdAndDayOfWeek(Long staffId, DayOfWeek dayOfWeek);
}
