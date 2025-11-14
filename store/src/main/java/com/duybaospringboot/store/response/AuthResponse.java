package com.duybaospringboot.store.response;

import com.duybaospringboot.store.dto.user.UserDTO;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class AuthResponse {
    String jwt;
    String role;
    UserDTO a;
}
