package com.duybaospringboot.store.response;

import com.fasterxml.jackson.annotation.JsonProperty;
import lombok.Builder;
import lombok.Data;

@Data
@Builder
public class CartItemResponse {
    @JsonProperty("ProductId")
    private Long id;
    private int quantity;
    private double price;

    private String name;
    private String imageUrl;
    private double currentPrice;
}