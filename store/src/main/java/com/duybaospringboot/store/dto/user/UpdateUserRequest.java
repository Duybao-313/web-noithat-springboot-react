package com.duybaospringboot.store.dto.user;

import lombok.Data;

@Data
public class UpdateUserRequest {
    private String email;
    private String fullName;
    private String phone;
    private String address;

}
