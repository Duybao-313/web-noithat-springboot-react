package com.duybaospringboot.store.service.impl;

import com.duybaospringboot.store.config.SecurityConfig;
import com.duybaospringboot.store.dto.user.UpdateUserRequest;
import com.duybaospringboot.store.dto.user.UserDTO;
import com.duybaospringboot.store.exception.AppException;
import com.duybaospringboot.store.exception.ErrorCode;
import com.duybaospringboot.store.mappers.UserMapper;
import com.duybaospringboot.store.model.UserStore;
import com.duybaospringboot.store.repository.UserRepository;
import com.duybaospringboot.store.service.UserService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import com.duybaospringboot.store.exception.NotFoundException;

import java.util.List;

@Service
public class UserServiceimpl implements UserService {
    @Autowired
    private UserRepository userRepository;
    @Autowired
    private UserMapper userMapper;
    @Autowired
    private SecurityConfig securityConfig;

    @Override
    public List<UserDTO> getAllUser() {
        List<UserDTO> users = userRepository.findAll().stream().map(c -> userMapper.toDTO(c)).toList();
        return users;
    }

    @Override
    public UserDTO getUser(Long id) {
        UserStore usera = userRepository.findById(id).orElseThrow(() -> new AppException(ErrorCode.USER_NOT_FOUND));
        UserDTO user = userMapper.toDTO(usera);
        return user;
    }

    @Override
    public UpdateUserRequest updateUser(Long id, UpdateUserRequest userRequest) {
        UserStore userStore = userRepository.findById(id).orElseThrow(() -> new NotFoundException("khong tim thay id de cap nhat"));
        userMapper.update(userRequest, userStore);
        userRepository.save(userStore);
        return userRequest;
    }
}
