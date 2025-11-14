package com.duybaospringboot.store.service;

import com.duybaospringboot.store.model.Order;
import com.duybaospringboot.store.response.OrderResponse;

import java.util.List;

public interface OrderService {
    public List<OrderResponse> getOrderByUser(Long userId);

    public OrderResponse createOrder(Long userId);

    public Order deleteOrder(Long userId, Long Order_id);

}
