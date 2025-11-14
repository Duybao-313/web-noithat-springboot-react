package com.duybaospringboot.store.repository;

import com.duybaospringboot.store.model.Role;
import org.springframework.data.jpa.repository.JpaRepository;

public interface RoleRepository extends JpaRepository<Role,Integer> {
}
