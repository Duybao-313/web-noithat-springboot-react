package com.duybaospringboot.store.response;

import com.duybaospringboot.store.model.OrderItem;
import com.duybaospringboot.store.model.Product;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@Builder
@AllArgsConstructor
@NoArgsConstructor
public class OrderItemResponse {
    private String name;
    private String imageUrl;
    private int quantity;
    private double price;


}