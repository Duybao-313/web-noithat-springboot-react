package com.duybaospringboot.store.controller;

import com.duybaospringboot.store.model.Order;
import com.duybaospringboot.store.response.ApiResponse;
import com.duybaospringboot.store.response.OrderResponse;
import com.duybaospringboot.store.response.UserCartResponse;
import com.duybaospringboot.store.service.OrderService;
import com.duybaospringboot.store.service.impl.JwtService;
import lombok.RequiredArgsConstructor;

import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequiredArgsConstructor
@RequestMapping("/api/orders")
public class OrderController {
    private final OrderService orderService;
    private final JwtService jwtService;


    @GetMapping("")
    public ApiResponse<List<OrderResponse>> getOrderByUser(@RequestHeader("Authorization") String tokenjwt) {
        String token = tokenjwt.substring(7).trim();
        Long userId = jwtService.extractUserId(token);
        List<OrderResponse> order = orderService.getOrderByUser(userId);
        return ApiResponse.<List<OrderResponse>>builder()
                .code("")
                .message("")
                .data(order)
                .build();
    }

    @PostMapping("/create")
    public ApiResponse<OrderResponse> createOrder(@RequestHeader("Authorization") String tokenjwt) {
        String token = tokenjwt.substring(7).trim();
        Long userId = jwtService.extractUserId(token);
        OrderResponse order = orderService.createOrder(userId);
        return ApiResponse.<OrderResponse>builder()
                .code("200")
                .message("luu order thanh cong")
                .data(order)
                .build();
    }

    @DeleteMapping("/Delete")
    public ApiResponse<Order> createOrder(@RequestHeader("Authorization") String tokenjwt, Long id) {
        String token = tokenjwt.substring(7).trim();
        Long userId = jwtService.extractUserId(token);
        Order order = orderService.deleteOrder(userId, id);
        return ApiResponse.<Order>builder()
                .code("")
                .message("")
                .data(order)
                .build();
    }

}
