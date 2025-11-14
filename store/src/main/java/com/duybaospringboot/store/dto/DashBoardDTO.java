package com.duybaospringboot.store.dto;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor
@Builder
public class DashBoardDTO {
    private Long totalProducts;
    private Long totalUsers;
    private Long totalOrders;
}
