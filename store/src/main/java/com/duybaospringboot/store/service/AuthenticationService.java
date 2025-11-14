package com.duybaospringboot.store.service;

import com.duybaospringboot.store.response.ApiResponse;
import com.duybaospringboot.store.response.AuthResponse;
import com.duybaospringboot.store.response.RegisterResponse;
import com.duybaospringboot.store.dto.user.*;

public interface AuthenticationService {
    public ApiResponse<RegisterResponse> UserRegister(UserRegisterRequest a);
    public boolean authenticate(UserRegisterRequest a);

   public ApiResponse<AuthResponse> login(UserLoginRequest a);

   public  String jwtcode(UserLoginRequest a);
}
