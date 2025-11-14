package com.duybaospringboot.store.repository;


import com.duybaospringboot.store.model.UserStore;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;

public interface UserRepository extends JpaRepository<UserStore, Long> {

    Optional<UserStore> findByUsername(String Username);
}
