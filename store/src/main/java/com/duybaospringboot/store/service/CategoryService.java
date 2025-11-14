package com.duybaospringboot.store.service;

import com.duybaospringboot.store.dto.category.CategoryDTO;
import com.duybaospringboot.store.response.CategoryResponse;
import com.duybaospringboot.store.model.Category;

import java.util.List;

public interface CategoryService {
    public List<CategoryDTO> getallcate();
    //lay 1 san pham
    public CategoryResponse getcate(Long id);
    //them
    public void addcate(Category a);
    //them nhieu

    public  void addmulti(List<Category> a);
    //xoa cate
    public void deletecate(Long id);
}
