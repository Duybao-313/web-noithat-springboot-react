package com.duybaospringboot.store.mappers;

import com.duybaospringboot.store.model.Order;
import com.duybaospringboot.store.response.OrderResponse;
import org.mapstruct.Mapper;

@Mapper(componentModel = "spring")

public interface OrderMapper {
    OrderResponse toResponse(Order order);
}
