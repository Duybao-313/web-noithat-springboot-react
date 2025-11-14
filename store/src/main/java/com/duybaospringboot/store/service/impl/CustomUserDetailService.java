package com.duybaospringboot.store.service.impl;

import com.duybaospringboot.store.exception.AppException;
import com.duybaospringboot.store.exception.ErrorCode;
import com.duybaospringboot.store.model.CustomUserDetail;
import com.duybaospringboot.store.model.UserStore;
import com.duybaospringboot.store.repository.UserRepository;

import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class CustomUserDetailService implements org.springframework.security.core.userdetails.UserDetailsService {
    private final UserRepository userRepository;

    @Override
    public CustomUserDetail loadUserByUsername(String username) {
        try {
            UserStore userStore = userRepository.findByUsername(username).orElseThrow(() -> new AppException(ErrorCode.USER_NOT_FOUND));

            return new CustomUserDetail(
                    userStore
            );
        } catch (Exception e) {
            System.out.println("❌ Lỗi trong loadUserByUsername: " + e.getClass().getSimpleName() + " - " + e.getMessage());
            throw e;
        }

    }


}
