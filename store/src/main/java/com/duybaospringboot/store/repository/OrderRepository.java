package com.duybaospringboot.store.repository;

import com.duybaospringboot.store.model.Order;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface OrderRepository extends JpaRepository<Order, Long> {
    List<Order> findAllByUserStore_Id(Long user_id);
}
