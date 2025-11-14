package com.duybaospringboot.store.controller;

import com.duybaospringboot.store.dto.DashBoardDTO;
import com.duybaospringboot.store.response.ApiResponse;
import com.duybaospringboot.store.repository.ProductRepository;
import com.duybaospringboot.store.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/dashboard")
@RequiredArgsConstructor
public class DashBoardController {
    private final ProductRepository productRepository;
    private final UserRepository userRepository;

    @GetMapping
    public ApiResponse<DashBoardDTO> summary() {
        DashBoardDTO dto = new DashBoardDTO();
        return ApiResponse.<DashBoardDTO>builder()
                .data(
                        dto.builder()
                                .totalOrders(0L)
                                .totalProducts(productRepository.count())
                                .totalUsers(userRepository.count())
                                .build())
                .build();
    }

}
