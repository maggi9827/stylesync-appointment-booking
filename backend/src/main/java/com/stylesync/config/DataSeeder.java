package com.stylesync.config;

import com.stylesync.model.Appointment;
import com.stylesync.model.BookingSession;
import com.stylesync.model.Schedule;
import com.stylesync.model.Service;
import com.stylesync.model.Staff;
import com.stylesync.repository.AppointmentRepository;
import com.stylesync.repository.BookingSessionRepository;
import com.stylesync.repository.ScheduleRepository;
import com.stylesync.repository.ServiceRepository;
import com.stylesync.repository.StaffRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;

import java.math.BigDecimal;
import java.time.DayOfWeek;
import java.time.LocalDateTime;
import java.time.LocalTime;
import java.util.Set;
import java.util.Random;

@Component
public class DataSeeder implements CommandLineRunner {

    @Autowired private ServiceRepository serviceRepository;
    @Autowired private StaffRepository staffRepository;
    @Autowired private ScheduleRepository scheduleRepository;
    @Autowired private AppointmentRepository appointmentRepository;
    @Autowired private BookingSessionRepository sessionRepository;

    @Override
    public void run(String... args) throws Exception {
        if (serviceRepository.count() == 0) {
            Service haircut = serviceRepository.save(new Service("Haircut", 30, new BigDecimal("35.00"), "Classic haircut and styling."));
            Service color = serviceRepository.save(new Service("Color Treatment", 120, new BigDecimal("120.00"), "Full color treatment."));
            Service blowout = serviceRepository.save(new Service("Blowout", 45, new BigDecimal("45.00"), "Wash and professional blowout."));
            Service beard = serviceRepository.save(new Service("Beard Trim", 15, new BigDecimal("20.00"), "Professional beard shaping and trim."));
            Service deep = serviceRepository.save(new Service("Deep Conditioning", 30, new BigDecimal("40.00"), "Revitalizing deep conditioning mask."));

            Staff alice = staffRepository.save(new Staff("Alice Johnson", "Senior Stylist", "Expert in color and cuts.", Set.of(haircut.getId(), color.getId(), blowout.getId())));
            Staff bob = staffRepository.save(new Staff("Bob Smith", "Barber", "Specializes in men's cuts and beards.", Set.of(haircut.getId(), beard.getId())));
            Staff charlie = staffRepository.save(new Staff("Charlie Davis", "Stylist", "Great with all hair types.", Set.of(haircut.getId(), blowout.getId(), deep.getId())));

            for (DayOfWeek day : DayOfWeek.values()) {
                if (day != DayOfWeek.SUNDAY) {
                    scheduleRepository.save(new Schedule(alice.getId(), day, LocalTime.of(9, 0), LocalTime.of(17, 0)));
                    scheduleRepository.save(new Schedule(bob.getId(), day, LocalTime.of(10, 0), LocalTime.of(18, 0)));
                    scheduleRepository.save(new Schedule(charlie.getId(), day, LocalTime.of(9, 0), LocalTime.of(15, 0)));
                }
            }

            // Seed Abandoned Sessions
            for(int i=0; i<5; i++) {
                BookingSession bs = new BookingSession();
                bs.setStartedAt(LocalDateTime.now().minusDays(i).minusMinutes(10));
                bs.setStatus("STARTED");
                sessionRepository.save(bs);
            }

            // Seed ~15 Appointments
            Random rnd = new Random();
            Staff[] staffArray = {alice, bob, charlie};
            Service[] serviceArray = {haircut, color, blowout, beard, deep};
            String[] statuses = {"BOOKED", "BOOKED", "BOOKED", "CANCELLED"};

            for(int i=0; i<15; i++) {
                Staff rndStaff = staffArray[rnd.nextInt(staffArray.length)];
                Service rndService = serviceArray[rnd.nextInt(serviceArray.length)];
                
                int dayOffset = rnd.nextInt(21) - 7; // -7 to +14 days
                LocalDateTime start = LocalDateTime.now().plusDays(dayOffset).withHour(10 + rnd.nextInt(6)).withMinute(0).withSecond(0).withNano(0);
                
                Appointment a = new Appointment();
                a.setServiceId(rndService.getId());
                a.setStaffId(rndStaff.getId());
                a.setCustomerName("Customer " + i);
                a.setCustomerEmail("cust" + i + "@example.com");
                a.setCustomerPhone("555-00" + i);
                a.setStartTime(start);
                a.setEndTime(start.plusMinutes(rndService.getDurationMinutes()));
                a.setStatus(statuses[rnd.nextInt(statuses.length)]);
                appointmentRepository.save(a);

                BookingSession bs = new BookingSession();
                bs.setStartedAt(LocalDateTime.now().minusDays(Math.abs(dayOffset)).minusMinutes(rnd.nextInt(10)+2));
                bs.setCompletedAt(bs.getStartedAt().plusSeconds(rnd.nextInt(120)+30));
                bs.setStatus("COMPLETED");
                sessionRepository.save(bs);
            }
        }
    }
}
