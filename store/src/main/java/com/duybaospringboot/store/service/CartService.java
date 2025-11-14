package com.duybaospringboot.store.service;

import com.duybaospringboot.store.model.Cart;
import com.duybaospringboot.store.response.UserCartResponse;

import java.util.List;

public interface CartService {
    List<Cart> getAllCart();

    UserCartResponse getCartByUserId(Long userId);

    void addItemCart(Long userId, Long productId, int quantity, double price);

    void deleteItemCart(Long ProductId, Long userId);
}
