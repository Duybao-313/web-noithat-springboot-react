package com.duybaospringboot.store.mappers;

import com.duybaospringboot.store.model.Product;
import com.duybaospringboot.store.response.CartItemResponse;
import org.mapstruct.Mapper;

@Mapper(componentModel = "spring")

public interface CartMapper {
    CartItemResponse toCartItemRes(Product product);

}
