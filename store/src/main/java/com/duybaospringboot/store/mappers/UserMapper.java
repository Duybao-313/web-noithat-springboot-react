package com.duybaospringboot.store.mappers;

import com.duybaospringboot.store.dto.user.UpdateUserRequest;
import com.duybaospringboot.store.dto.user.UserDTO;
import com.duybaospringboot.store.dto.user.UserRegisterRequest;
import com.duybaospringboot.store.model.UserStore;
import org.mapstruct.Mapper;
import org.mapstruct.MappingTarget;


@Mapper(componentModel = "spring")
public interface UserMapper {
    UserDTO toDTO(UserStore userStore);

    UserStore toEntity(UserRegisterRequest user);
    void update(UpdateUserRequest userRequest,@MappingTarget UserStore userStore);
}
