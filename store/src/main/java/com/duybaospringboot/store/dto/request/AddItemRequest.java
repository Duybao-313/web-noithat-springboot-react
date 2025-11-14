package com.duybaospringboot.store.dto.request;

import lombok.Builder;
import lombok.Data;

@Data
@Builder
public class AddItemRequest {
    private Long productId;
    private int quantity;
    private double price;
}

