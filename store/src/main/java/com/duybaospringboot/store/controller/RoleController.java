package com.duybaospringboot.store.controller;

import com.duybaospringboot.store.model.Role;
import com.duybaospringboot.store.repository.RoleRepository;
import io.swagger.v3.oas.annotations.parameters.RequestBody;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

@RestController
@RequiredArgsConstructor
@RequestMapping("/api/role")
        public class RoleController {
    private final   RoleRepository roleRepository;

    @GetMapping("/cre")
    public String taroel(){
    Role role=new Role();
    role.setName("jasjds");
    roleRepository.save(role);
    return "thanh cong";}
}
