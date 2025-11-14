package com.duybaospringboot.store.mappers;

import com.duybaospringboot.store.dto.category.CategoryDTO;
import com.duybaospringboot.store.response.CategoryResponse;
import com.duybaospringboot.store.model.Category;
import org.mapstruct.Mapper;



@Mapper(componentModel = "spring")
public interface CategoryMapper {
    Category toEntity(CategoryDTO category);
    CategoryDTO toDTO(Category category);
    CategoryResponse toResponse(Category category);
}
