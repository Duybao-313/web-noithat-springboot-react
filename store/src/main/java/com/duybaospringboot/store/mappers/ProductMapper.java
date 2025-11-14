package com.duybaospringboot.store.mappers;

import com.duybaospringboot.store.dto.product.ProductDTO;

import com.duybaospringboot.store.response.CartItemResponse;
import com.duybaospringboot.store.response.ProductResponse;
import com.duybaospringboot.store.model.Product;

import org.mapstruct.Mapper;
import org.mapstruct.Mapping;


@Mapper(componentModel = "spring", uses = CategoryMapperHelper.class)

public interface ProductMapper {
    @Mapping(target = "categories", ignore = true)
    Product toEntity(ProductDTO a);

    @Mapping(target = "categoryIds", source = "categories")
    ProductDTO toDTO(Product a);

    @Mapping(target = "categoryIds", source = "categories")
    ProductResponse toResponse(Product product);


}
