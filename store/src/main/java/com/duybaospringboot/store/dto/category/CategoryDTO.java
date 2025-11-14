package com.duybaospringboot.store.dto.category;

import jakarta.validation.constraints.NotBlank;
import lombok.Data;

@Data
public class CategoryDTO {
    private Long id;
    @NotBlank(message = "ten danh muc khong dc de trong")
    private String name;
}
