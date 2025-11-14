package com.duybaospringboot.store.service;

import com.duybaospringboot.store.dto.user.UpdateUserRequest;
import com.duybaospringboot.store.dto.user.UserDTO;
import com.duybaospringboot.store.dto.user.UserRegisterRequest;

import java.util.List;

public interface UserService {
    public List<UserDTO> getAllUser();


    public UserDTO getUser(Long id);

    public UpdateUserRequest updateUser(Long id, UpdateUserRequest userRequest);
}
