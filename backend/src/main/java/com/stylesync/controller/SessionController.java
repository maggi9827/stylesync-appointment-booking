package com.stylesync.controller;

import com.stylesync.model.BookingSession;
import com.stylesync.repository.BookingSessionRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/sessions")
public class SessionController {
    @Autowired
    private BookingSessionRepository sessionRepository;
    
    @PostMapping("/start")
    public BookingSession startSession() {
        BookingSession session = new BookingSession();
        return sessionRepository.save(session);
    }
}
