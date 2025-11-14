package com.duybaospringboot.store.controller;

import com.duybaospringboot.store.response.ApiResponse;
import com.duybaospringboot.store.dto.category.CategoryDTO;
import com.duybaospringboot.store.response.CategoryResponse;
import com.duybaospringboot.store.model.Category;

import com.duybaospringboot.store.service.impl.CategoryServiceImpl;
import lombok.RequiredArgsConstructor;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

//@CrossOrigin(origins = "http://localhost:5137")

@RestController
@RequestMapping("/api/categories")
@RequiredArgsConstructor
public class CategoryController {

    private final CategoryServiceImpl cateservice;
    //lay list cate
    @GetMapping
    public List<CategoryDTO> GetAllCategory(){
      return  cateservice.getallcate();

    }

    //lay 1 cate
    @GetMapping("/{cate_id}")
    public ApiResponse<CategoryResponse> getcategory(@PathVariable Long cate_id){
           CategoryResponse a  = cateservice.getcate(cate_id);
            return ApiResponse.<CategoryResponse>builder()
                    .code("200")
                    .message("lay thanh cong danh muc")
                    .data(a)
                    .build();


    }
    @PostMapping
    public ResponseEntity<String> addCategory(@RequestBody Category add){
        cateservice.addcate(add);
        return ResponseEntity.ok("them thanh cong");
    }
    // them nhieu
    @PostMapping("/bulk")
    public ResponseEntity<String> addmulticate(@RequestBody List<Category> a){
        cateservice.addmulti(a);
       return ResponseEntity.ok("thanh cong them nhieu loai hang");




    }

    //xoa
  @DeleteMapping("/{id}")
    public ResponseEntity<String> deletecate(@PathVariable Long id){
        cateservice.deletecate(id);
           return ResponseEntity.ok("xoa thanh cong loai hang so: "+id);
    }



}
