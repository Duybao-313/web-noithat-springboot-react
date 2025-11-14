package com.duybaospringboot.store.service.impl;

import com.duybaospringboot.store.config.SecurityConfig;
import com.duybaospringboot.store.model.Cart;
import com.duybaospringboot.store.repository.CartRepository;
import com.duybaospringboot.store.response.ApiResponse;
import com.duybaospringboot.store.response.AuthResponse;
import com.duybaospringboot.store.response.RegisterResponse;
import com.duybaospringboot.store.dto.user.*;
import com.duybaospringboot.store.exception.AppException;
import com.duybaospringboot.store.exception.ErrorCode;

import com.duybaospringboot.store.mappers.UserMapper;
import com.duybaospringboot.store.model.CustomUserDetail;
import com.duybaospringboot.store.model.UserStore;
import com.duybaospringboot.store.repository.RoleRepository;
import com.duybaospringboot.store.repository.UserRepository;
import com.duybaospringboot.store.service.AuthenticationService;
import lombok.RequiredArgsConstructor;

import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.security.crypto.password.PasswordEncoder;

import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class AuthenticationServiceImpl implements AuthenticationService {

    private final UserMapper userMapper;

    private final UserRepository userRepository;
    private final RoleRepository roleRepository;
    private final JwtService jwtService;
    private final AuthenticationManager authenticationManager;
    private final SecurityConfig securityConfig;
    private final PasswordEncoder passwordEncoder;
    private final CartRepository cartRepository;

    @Override
    public ApiResponse<RegisterResponse> UserRegister(UserRegisterRequest a) {
        UserStore user = new UserStore();
        user = userMapper.toEntity(a);
        user.setPassword(passwordEncoder.encode(a.getPassword()));
        user.setRole(roleRepository.findById(1).orElseThrow(() -> new AppException(ErrorCode.ROLE_NOT_FOUND)));
        // Lưu user
        userRepository.save(user);
        //them gio hang cua user do khi tao
        if (!cartRepository.existsByUserId(user.getId())) {
            Cart cart = new Cart();
            cart.setUserId(user.getId());
            cartRepository.save(cart);
        }
        return ApiResponse.<RegisterResponse>builder()
                .message("dang ky thanh cong")
                .code("200")
                .data(new RegisterResponse().builder()
                        .id(user.getId())
                        .username(user.getUsername())
                        .email(user.getEmail())
                        .build())
                .build();

    }

    @Override
    public boolean authenticate(UserRegisterRequest a) {
        var u = userRepository.findByUsername(a.getUsername()).orElseThrow(() -> new AppException(ErrorCode.USER_NOT_FOUND));
        PasswordEncoder passwordEncoder = new BCryptPasswordEncoder(10);
        return passwordEncoder.matches(a.getPassword(), u.getPassword());
    }

    @Override
    public ApiResponse<AuthResponse> login(UserLoginRequest a) {
        org.springframework.security.core.Authentication authentication = authenticationManager.authenticate(
                new UsernamePasswordAuthenticationToken(a.getUsername(), a.getPassword())
        );
        // Lấy thông tin user từ authentication
//        UserStore userStore = (UserStore) authentication.getPrincipal();
        CustomUserDetail userDetail = (CustomUserDetail) authentication.getPrincipal();
        UserStore userStore = userDetail.getUser();
        String token = jwtService.generateToken(userStore.getUsername(), userStore.getRole().getName(), userStore.getId());
        UserDTO userDTO = userMapper.toDTO(userStore); //
        String role = userStore.getRole().getName();
        return ApiResponse.<AuthResponse>builder()
                .code("200")
                .message("lay thong tin nguoi dung thanh cong")
                .data(new AuthResponse(token, role, userDTO))
                .build();

    }

    @Override
    public String jwtcode(UserLoginRequest a) {
        try {
            org.springframework.security.core.Authentication authentication = authenticationManager.authenticate(
                    new UsernamePasswordAuthenticationToken(a.getUsername(), a.getPassword())
            );
            CustomUserDetail customUserDetail = (CustomUserDetail) authentication.getPrincipal();

            String token = jwtService.generateToken(customUserDetail.getUsername(), customUserDetail.getUser().getRole().getName(), customUserDetail.getUser().getId());

            System.out.println("Token: " + token);
            return token;
        } catch (Exception e) {
            System.out.println("❌ Lỗi xác thực: " + e.getClass().getSimpleName() + " - " + e.getMessage());
            throw e;
        }
    }


}
