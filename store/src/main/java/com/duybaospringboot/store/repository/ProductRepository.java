package com.duybaospringboot.store.repository;

import com.duybaospringboot.store.model.Product;
import com.duybaospringboot.store.response.ProductResponse;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.EntityGraph;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;

import java.util.List;


public interface ProductRepository extends JpaRepository<Product, Long> {
    //  lisst product theo id
    @EntityGraph(attributePaths = "categories")
    @Query("SELECT p FROM Product p JOIN p.categories c WHERE c.id IN :categoryIds")
    Page<Product> findByCategoryIds(List<Long> categoryIds, Pageable pageable);

    @Query("SELECT p FROM Product p ")
    Page<Product> findAll(Pageable pageable);

    @EntityGraph(attributePaths = "categories")
    @Query("select a from Product a")
    List<Product> findAllWithCategoryId();

}