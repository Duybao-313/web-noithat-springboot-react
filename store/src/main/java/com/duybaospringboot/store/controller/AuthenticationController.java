package com.duybaospringboot.store.controller;

import com.duybaospringboot.store.response.ApiResponse;
import com.duybaospringboot.store.response.AuthResponse;

import com.duybaospringboot.store.response.RegisterResponse;
import com.duybaospringboot.store.dto.user.UserLoginRequest;
import com.duybaospringboot.store.dto.user.UserRegisterRequest;
import com.duybaospringboot.store.mappers.UserMapper;

import com.duybaospringboot.store.service.AuthenticationService;
import jakarta.validation.Valid;
import lombok.*;
import org.springframework.web.bind.annotation.*;

@RestController
@RequiredArgsConstructor
@RequestMapping("/auth")
public class AuthenticationController {

    private final AuthenticationService authenticationService;
    private final UserMapper userMapper;


    @GetMapping
 public String hello(){
     return"hello";
 }
    @PostMapping("/register")
    public ApiResponse<RegisterResponse> registeracc(@Valid @RequestBody UserRegisterRequest a){


            return authenticationService.UserRegister(a);


    }
    @PostMapping ("/login")
    public ApiResponse<AuthResponse>userinfo(@RequestBody UserLoginRequest a){

    return authenticationService.login(a);
    }
    @PostMapping("/asa") String testjwt (@RequestBody UserLoginRequest a){
     return authenticationService.jwtcode(a);
    }

}
