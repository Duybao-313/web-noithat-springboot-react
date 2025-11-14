package com.duybaospringboot.store.repository;

import com.duybaospringboot.store.model.CartItem;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.util.List;
import java.util.Optional;

public interface CartItemRepository extends JpaRepository<CartItem, Long> {
    //    List<CartItem> findByUserId(Long userId);
    Optional<CartItem> findByCartIdAndProductId(Long cartId, Long productId);

    @Query("SELECT c.productId FROM CartItem c WHERE c.cart.id = :cartId")
    List<Long> findProductIdsByCartId(@Param("cartId") Long cartId);

    List<CartItem> findAllByCart_userId(Long userId);

}
