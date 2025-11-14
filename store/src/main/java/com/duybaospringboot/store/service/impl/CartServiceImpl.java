package com.duybaospringboot.store.service.impl;

import com.duybaospringboot.store.mappers.CartMapper;
import com.duybaospringboot.store.model.Cart;
import com.duybaospringboot.store.model.CartItem;
import com.duybaospringboot.store.model.Product;
import com.duybaospringboot.store.repository.CartItemRepository;
import com.duybaospringboot.store.repository.CartRepository;
import com.duybaospringboot.store.repository.ProductRepository;
import com.duybaospringboot.store.response.CartItemResponse;
import com.duybaospringboot.store.response.UserCartResponse;
import com.duybaospringboot.store.service.CartService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.Collections;
import java.util.List;
import java.util.Optional;

@Service
@RequiredArgsConstructor
public class CartServiceImpl implements CartService {
    private final CartRepository cartRepository;
    private final CartItemRepository cartItemRepository;
    private final ProductRepository productRepository;
    private final CartMapper cartMapper;

    public List<Cart> getAllCart() {
        return cartRepository.findAll();
    }

    public UserCartResponse getCartByUserId(Long userId) {
        Cart cart = cartRepository.findByUserId(userId);

        if (cart == null || cart.getItems().isEmpty()) {
            return UserCartResponse.builder()
                    .products(Collections.emptyList())
                    .totalItem(0)
                    .totalQuantity(0)
                    .totalPrice(0)
                    .build();
        }

        List<CartItemResponse> items = cart.getItems().stream()
                .map(item -> {
                    Product product = productRepository.findById(item.getProductId())
                            .orElseThrow(() -> new RuntimeException("Không tìm thấy sản phẩm với ID: " + item.getProductId()));

                    return CartItemResponse.builder()
                            .id(product.getId())
                            .name(product.getName())
                            .imageUrl(product.getImageUrl())
                            .price(product.getPrice())
                            .quantity(item.getQuantity()) // từ CartItem
                            .build();
                })
                .toList();

        double totalPrice = items.stream()
                .mapToDouble(i -> i.getPrice() * i.getQuantity())
                .sum();

        int totalQuantity = items.stream()
                .mapToInt(CartItemResponse::getQuantity)
                .sum();

        return UserCartResponse.builder()
                .products(items)
                .totalItem(items.size())
                .totalQuantity(totalQuantity)
                .totalPrice(totalPrice)
                .build();
    }

    public void addItemCart(Long userId, Long productId, int quantity, double price) {
        Cart cart = cartRepository.findByUserId(userId);
        Optional<CartItem> cartItemOptional = cartItemRepository.findByCartIdAndProductId(cart.getId(), productId);
        if (cartItemOptional.isPresent()) {
            CartItem item = cartItemOptional.get();
            item.setQuantity(item.getQuantity() + quantity);
            cartItemRepository.save(item);
        } else {
            CartItem newItem = new CartItem();
            newItem.setCart(cart);
            newItem.setProductId(productId);
            newItem.setQuantity(quantity);
            newItem.setPrice(price);
            cartItemRepository.save(newItem);
        }
    }

    @Override
    public void deleteItemCart(Long userId, Long productId) {
        Cart cartOpt = cartRepository.findByUserId(userId);


        Long cartId = cartOpt.getId();

        Optional<CartItem> itemOpt = cartItemRepository.findByCartIdAndProductId(cartId, productId);
        if (itemOpt.isEmpty()) {
            throw new RuntimeException("Không tìm thấy sản phẩm trong giỏ hàng với ID: " + productId);
        }

        cartItemRepository.deleteById(itemOpt.get().getId());
    }
}