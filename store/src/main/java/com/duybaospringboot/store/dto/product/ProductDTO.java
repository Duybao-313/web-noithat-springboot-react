package com.duybaospringboot.store.dto.product;


import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotEmpty;
import lombok.Builder;
import lombok.Data;

import java.util.List;


@Data
@Builder
public class ProductDTO {

    private Long id;
    @NotBlank(message = "khong duoc de trong")
    private String name;
    private String description;
    @Min(value = 0,message = "Gia Phai tren 0")
    private double price;
    @Min(value = 0,message = "Gia Phai tren 0")
    private int quantity;
    private String imageUrl;
    private String size;
    private String material;
    @NotEmpty(message = "khong duoc de trong loai hang")
    private List<Long> categoryIds;

}
