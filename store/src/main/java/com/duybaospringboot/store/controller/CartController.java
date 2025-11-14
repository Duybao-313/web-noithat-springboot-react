package com.duybaospringboot.store.controller;

import com.duybaospringboot.store.dto.request.AddItemRequest;
import com.duybaospringboot.store.model.Cart;
import com.duybaospringboot.store.response.ApiResponse;
import com.duybaospringboot.store.response.UserCartResponse;
import com.duybaospringboot.store.service.CartService;
import com.duybaospringboot.store.service.impl.JwtService;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequiredArgsConstructor
@RequestMapping("/api/carts")
public class CartController {
    private final CartService cartService;
    private final JwtService jwtService;

    @GetMapping("")
    public ApiResponse<List<Cart>> getAllCart() {
        return ApiResponse.<List<Cart>>builder()
                .data(cartService.getAllCart())
                .code("200")
                .message("lay thanh cong cac gio hang ")
                .build();
    }

    @GetMapping("/user")
    public ApiResponse<UserCartResponse> getCartByUser(@RequestHeader("Authorization") String tokenjwt) {
        String token = tokenjwt.substring(7).trim();
        Long userId = jwtService.extractUserId(token);
        return ApiResponse.<UserCartResponse>builder()
                .message("gio hang cua ID: " + userId)
                .code("200")
                .data(cartService.getCartByUserId(userId))
                .build();
    }

    @PostMapping("/additem")
    public ApiResponse<String> AddItem(@RequestHeader("Authorization") String tokenjwt, @RequestBody AddItemRequest request) {
        String token = tokenjwt.substring(7).trim();
        Long userId = jwtService.extractUserId(token);
        cartService.addItemCart(userId, request.getProductId(), request.getQuantity(), request.getPrice());
        return ApiResponse.<String>builder()
                .data("")
                .code("200")
                .message("them thanh cong san pham vao gio hang").build();
    }

    @DeleteMapping("/deleteItem/{productId}")
    public ApiResponse<String> Deleteitem(@RequestHeader("Authorization") String tokenjwt, @PathVariable Long productId) {
        String token = tokenjwt.substring(7).trim();
        Long userId = jwtService.extractUserId(token);
        cartService.deleteItemCart(userId, productId);
        return ApiResponse.<String>builder()
                .data("")
                .code("200")
                .message("xoa thanh cong san pham vao gio hang").build();
    }

}
