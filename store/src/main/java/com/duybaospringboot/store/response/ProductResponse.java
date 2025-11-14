package com.duybaospringboot.store.response;


import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotEmpty;
import lombok.Builder;
import lombok.Data;

import java.util.List;


@Data
@Builder
public class ProductResponse {

    private Long id;
    private String name;
    private String description;
    private double price;
    private int quantity;
    private String imageUrl;
    private String size;
    private String material;
    private List<Long> categoryIds;

}
