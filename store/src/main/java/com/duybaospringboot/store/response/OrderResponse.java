package com.duybaospringboot.store.response;

import com.duybaospringboot.store.model.Order;
import com.duybaospringboot.store.model.OrderItem;
import com.duybaospringboot.store.model.Product;
import com.duybaospringboot.store.model.UserStore;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.Date;
import java.util.List;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class OrderResponse {
    private Long id;
    private String status;
    private Date create_at;
    private String payment_method;
    private double totalPrice;
    private int totalQuantity;
    private UserStore userStore;
    private List<OrderItemResponse> orderItems;


}