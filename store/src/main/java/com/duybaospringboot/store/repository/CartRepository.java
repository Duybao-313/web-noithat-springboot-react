package com.duybaospringboot.store.repository;

import com.duybaospringboot.store.model.Cart;
import org.springframework.data.jpa.repository.JpaRepository;

public interface CartRepository extends JpaRepository<Cart, Long> {
    Cart findByUserId(Long userId);

    boolean existsByUserId(Long userid);
}
