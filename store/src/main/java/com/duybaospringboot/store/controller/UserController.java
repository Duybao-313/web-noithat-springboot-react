package com.duybaospringboot.store.controller;

import com.duybaospringboot.store.dto.user.UpdateUserRequest;
import com.duybaospringboot.store.dto.user.UserDTO;
import com.duybaospringboot.store.model.CustomUserDetail;
import com.duybaospringboot.store.model.UserStore;
import com.duybaospringboot.store.response.ApiResponse;
import com.duybaospringboot.store.response.AuthResponse;
import com.duybaospringboot.store.service.UserService;
import com.duybaospringboot.store.service.impl.JwtService;
import lombok.RequiredArgsConstructor;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/users")
@RequiredArgsConstructor
public class UserController {
    private final UserService userService;
    private final JwtService jwtService;
    //    @Autowired
    private AuthenticationManager authenticationManager;

    @GetMapping("")
    public List<UserDTO> getAllUser() {
        List<UserDTO> users = userService.getAllUser();

        return users;
    }

    @GetMapping("/me/update")
    public ApiResponse<UserDTO> getCurrentUser(@RequestHeader("Authorization") String tokenjwt) {
        String token = tokenjwt.substring(7).trim();
        Long userId = jwtService.extractUserId(token);
        System.out.println(userId + "hellooooo");
        return ApiResponse.<UserDTO>builder().data(userService.getUser(userId)).build()
                ;
    }

    @GetMapping("/me")
    public ResponseEntity<?> getCurrentUser(Authentication authentication) {
        if (authentication == null) return ResponseEntity.status(401).build();
        CustomUserDetail customUserDetail = (CustomUserDetail) authentication.getPrincipal();
        UserStore userStore = customUserDetail.getUser();
        return ResponseEntity.ok(userStore);
    }

    @PutMapping("/{id}")
    public ResponseEntity<?> updateUser(@PathVariable Long id, @RequestBody UpdateUserRequest userRequest) {

        return ResponseEntity.ok(userService.updateUser(id, userRequest));
    }

    @PutMapping("/update")
    public ResponseEntity<?> updateUser(@RequestHeader("Authorization") String tokenjwt, @RequestBody UpdateUserRequest userRequest) {
        String token = tokenjwt.substring(7).trim();
        Long userId = jwtService.extractUserId(token);

        return ResponseEntity.ok(userService.updateUser(userId, userRequest));
    }

}
