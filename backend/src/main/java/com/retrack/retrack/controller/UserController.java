package com.retrack.retrack.controller;

import com.retrack.retrack.entity.User;
import com.retrack.retrack.service.UserService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.Optional;

@RestController
@RequestMapping("/api/users")
@CrossOrigin(origins = "http://localhost:5173")
public class UserController {
    @Autowired
    private UserService userService;

    @PostMapping("/register")
    public ResponseEntity<User> register(@RequestBody User user) {
        return ResponseEntity.ok(userService.registerUser(user));
    }

    @PostMapping("/login")
    public ResponseEntity<User> login(@RequestBody User loginReq) {
        Optional<User> user = userService.loginUser(loginReq.getEmail(), loginReq.getPassword());
        return user.map(ResponseEntity::ok)
                .orElse(ResponseEntity.status(401).build());
    }
}
