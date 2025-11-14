package com.duybaospringboot.store.mappers;

import com.duybaospringboot.store.model.Category;
import org.springframework.stereotype.Component;

import java.util.List;

@Component
public class CategoryMapperHelper {
    public List<Long> mapCategoryIds(List<Category> categories) {
        return categories.stream()
                .map(Category::getId)
                .toList();
    }
}