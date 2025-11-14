package com.duybaospringboot.store.repository;

import com.duybaospringboot.store.model.Category;
import org.springframework.data.jpa.repository.JpaRepository;

public interface CategoryRepository extends JpaRepository<Category,Long> {
}
