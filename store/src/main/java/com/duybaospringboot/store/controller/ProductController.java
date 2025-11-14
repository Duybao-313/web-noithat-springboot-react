package com.duybaospringboot.store.controller;


import com.duybaospringboot.store.response.ApiResponse;
import com.duybaospringboot.store.dto.category.CategoryIdRequest;
import com.duybaospringboot.store.dto.product.ProductDTO;
import com.duybaospringboot.store.response.PageResponse;
import com.duybaospringboot.store.response.ProductResponse;
import com.duybaospringboot.store.mappers.ProductMapper;
import com.duybaospringboot.store.repository.CategoryRepository;
import com.duybaospringboot.store.repository.ProductRepository;
import com.duybaospringboot.store.service.ProductService;
import io.swagger.v3.oas.annotations.Operation;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;

import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;
import org.springframework.hateoas.EntityModel;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;


import java.util.List;

import java.util.Set;


//@CrossOrigin(origins = "http://localhost:5137")
@RestController
@RequiredArgsConstructor
@RequestMapping("/api/products")  // API chính
public class ProductController {


    private final ProductService proservice;

    private final ProductRepository productrepo;

    private final ProductMapper productmapper;
    private final CategoryRepository categoryRepository;


    // Lấy danh sách tất cả sản phẩm (GET)
    @GetMapping("/productsall")
    public ApiResponse<List<ProductResponse>> getAllProducts(

    ) {

        return ApiResponse.<List<ProductResponse>>builder().message("thanh cong").data(proservice.getAllProductsno()).build();
    }

    @GetMapping
    public ApiResponse<PageResponse<ProductResponse>> getAllProducts(
            @RequestParam(required = false, defaultValue = "0", name = "page") Integer page,
            @RequestParam(required = false, defaultValue = "8", name = "size") Integer size,

            @RequestParam(required = false, defaultValue = "", name = "sort") String sort,
            @RequestParam(required = false, name = "categoryId") List<Long> categoryIds
    ) {
        if (!Set.of("name", "price", "quantity").contains(sort)) {
            sort = "name";
        }
        Pageable pageable = PageRequest.of(page, size, Sort.by(sort));
        return proservice.getAllProducts(categoryIds, pageable);
    }

    @GetMapping("/{id}")
    public ApiResponse<EntityModel<ProductDTO>> product1(@PathVariable Long id) {
        ProductDTO a = proservice.get1product(id);
        EntityModel<ProductDTO> model = EntityModel.of(a);
//        model.add(linkTo(methodOn(ProductController.class).product1(id)).withSelfRel());
//        model.add(linkTo(methodOn(ProductController.class).getAllProducts(null,null,null,null).withRel("allproducts"));
//        model.add(linkTo(methodOn(ProductController.class).DeleteProduct(id)).withRel("delete"));

        return ApiResponse.<EntityModel<ProductDTO>>builder()
                .code("200")
                .message("hello")
                .data(model)
                .build();


    }


    //     Thêm một sản phẩm mới (POST)
    @PostMapping
    public ApiResponse<ProductResponse> addProduct(@Valid @RequestBody ProductDTO product) {

        return ApiResponse.<ProductResponse>builder()
                .code("200")
                .message("them thanh cong san pham")
                .data(proservice.addProduct(product))
                .build();
    }

    //them nnhieu san pham
    @Operation(summary = "Thêm nhiều sản phẩm", description = "Nhận danh sách sản phẩm và lưu vào database")

    @PostMapping("/bulk")
    public ResponseEntity<String> addMultiProduct(@RequestBody List<ProductDTO> a) {
        proservice.addmultiproduct(a);
        return ResponseEntity.ok("them thanh cong " + a.size() + " san pham");
    }


    // cap nhat san pham
    @PutMapping("/{id}")
    public ResponseEntity<?> updateProduct(@PathVariable Long id, @RequestBody ProductDTO product) {

        proservice.updateProduct(id, product);
        return ResponseEntity.ok("sua thanh cong id:" + id);

    }
    //capnhat cate

    @PutMapping("/{id}/categoyy")
    public ResponseEntity<String> updatecate(@PathVariable Long id, @RequestBody CategoryIdRequest cate_id) {
        Long i = cate_id.getCate_id();
        proservice.updatecate(id, i);
        return ResponseEntity.ok("thanh cong cap nhat danh muc");

    }

    //delete
    @DeleteMapping("/{id}")
    public ResponseEntity<?> DeleteProduct(@PathVariable Long id) {

        proservice.deleteproduct(id);
        return ResponseEntity.ok("xoa thanh cong id:" + id);

    }
}

