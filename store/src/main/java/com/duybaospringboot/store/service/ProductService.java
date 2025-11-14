package com.duybaospringboot.store.service;

import com.duybaospringboot.store.dto.product.ProductDTO;
import com.duybaospringboot.store.response.ApiResponse;
import com.duybaospringboot.store.response.PageResponse;
import com.duybaospringboot.store.response.ProductResponse;
import com.duybaospringboot.store.model.Product;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;

import java.util.List;

public interface ProductService {
    //    public Product ConvertProduct(ProductDTO dto);
    //1product
    public ProductDTO get1product(Long id);

    // Tạo phương thức Lấy toàn bộ danh sách sản phẩm
    public ApiResponse<PageResponse<ProductResponse>> getAllProducts(List<Long> categoryIds, Pageable pageable);

    public List<ProductResponse> getAllProductsno();


    // Tạo phương thức thêm sản phẩm mới
    public ProductResponse addProduct(ProductDTO product);

    //cap nhat san pham
    public void updateProduct(Long id, ProductDTO product);

    public void deleteproduct(Long id);

    public void addmultiproduct(List<ProductDTO> a);

    public Product updatecate(Long id, Long cate_id);
}
