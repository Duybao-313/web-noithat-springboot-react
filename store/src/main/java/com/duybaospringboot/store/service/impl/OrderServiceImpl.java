package com.duybaospringboot.store.service.impl;

import com.duybaospringboot.store.exception.AppException;
import com.duybaospringboot.store.exception.ErrorCode;
import com.duybaospringboot.store.mappers.OrderMapper;
import com.duybaospringboot.store.model.CartItem;
import com.duybaospringboot.store.model.Order;
import com.duybaospringboot.store.model.OrderItem;
import com.duybaospringboot.store.model.UserStore;
import com.duybaospringboot.store.repository.CartItemRepository;
import com.duybaospringboot.store.repository.OrderRepository;
import com.duybaospringboot.store.repository.ProductRepository;
import com.duybaospringboot.store.repository.UserRepository;

import com.duybaospringboot.store.response.OrderResponse;
import com.duybaospringboot.store.service.OrderService;

import lombok.RequiredArgsConstructor;

import org.springframework.stereotype.Service;

import java.util.Date;
import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class OrderServiceImpl implements OrderService {
    private final OrderRepository orderRepository;
    private final UserRepository userRepository;
    private final CartItemRepository cartItemRepository;
    private final ProductRepository productRepository;
    private final OrderMapper orderMapper;

    public List<OrderResponse> getOrderByUser(Long userId) {
        List<Order> orderList = orderRepository.findAllByUserStore_Id(userId);
        List<OrderResponse> order2 = orderList.stream().map(item -> orderMapper.toResponse(item)).toList();
        return order2;
    }

    ;

    public OrderResponse createOrder(Long userId) {
        UserStore user = userRepository.findById(userId).orElseThrow(() -> new AppException(ErrorCode.USER_NOT_FOUND));
        List<CartItem> cartItemList = cartItemRepository.findAllByCart_userId(userId);
        if (cartItemList.isEmpty()) {
            throw new AppException(ErrorCode.CART_EMPTY);
        }

        int totalQuantity = cartItemList.stream()
                .mapToInt(CartItem::getQuantity)
                .sum();
        double totalPrice = cartItemList.stream()
                .mapToDouble(item -> item.getQuantity() * item.getPrice())
                .sum();
        Order order = Order.builder()

                .status("PENDING")
                .create_at(new Date())
                .payment_method("COD")
                .totalPrice(totalPrice)
                .totalQuantity(totalQuantity)
                .userStore(user)
                .build();
        List<OrderItem> orderItems = cartItemList.stream()
                .map(cartItem -> OrderItem.builder()
                        .order(order) // gán quan hệ ngược
                        .product(productRepository.findById(cartItem.getProductId()).orElseThrow(() -> new AppException(ErrorCode.PRODUCT_NOT_FOUND)))
                        .quantity(cartItem.getQuantity())
                        .price(cartItem.getPrice())
                        .build())
                .collect(Collectors.toList());

        order.setOrderItems(orderItems);
        order.getOrderItems().forEach(item -> {
            System.out.println("Product: " + item.getProduct());
            System.out.println("Name: " + (item.getProduct() != null ? item.getProduct().getName() : "NULL"));
        });
        orderRepository.save(order);

        cartItemRepository.deleteAll(cartItemList);
        return orderMapper.toResponse(order);
    }

    ;

    public Order deleteOrder(Long userId, Long Order_id) {

        return null;

    }

    ;
}
