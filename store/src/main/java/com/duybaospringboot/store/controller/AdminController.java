package com.duybaospringboot.store.controller;

import com.duybaospringboot.store.service.impl.JwtService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestHeader;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.Map;

@RestController
@RequiredArgsConstructor
@PreAuthorize("hasRole('ADMIN')")
@RequestMapping("/admin")
public class AdminController {
    private final JwtService jwtService;
    @GetMapping("/dashboard")
    public ResponseEntity<?> dashboardtest(@RequestHeader("Authorization")  String authHeader){
        String token = authHeader.replace("Bearer ", "");
        boolean a =jwtService.isAdmin(token);
        return  ResponseEntity.ok(Map.of("isAdmin",a));
    }
}
