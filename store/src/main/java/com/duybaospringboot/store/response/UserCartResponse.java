package com.duybaospringboot.store.response;

import com.duybaospringboot.store.model.CartItem;
import lombok.Builder;
import lombok.Data;

import java.util.List;

@Data
@Builder
public class UserCartResponse {
    private int totalItem;
    private List<CartItemResponse> products;
    private int totalQuantity;
    private double totalPrice;
}
