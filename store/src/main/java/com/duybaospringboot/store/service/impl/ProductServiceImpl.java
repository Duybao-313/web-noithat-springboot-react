package com.duybaospringboot.store.service.impl;


import com.duybaospringboot.store.dto.product.ProductDTO;
import com.duybaospringboot.store.model.PageMetaData;
import com.duybaospringboot.store.response.ApiResponse;
import com.duybaospringboot.store.response.PageResponse;
import com.duybaospringboot.store.response.ProductResponse;
import com.duybaospringboot.store.exception.NotFoundException;
//
import com.duybaospringboot.store.mappers.ProductMapper;
import com.duybaospringboot.store.model.Category;
import com.duybaospringboot.store.model.Product;
import com.duybaospringboot.store.repository.CategoryRepository;
import com.duybaospringboot.store.repository.ProductRepository;
import com.duybaospringboot.store.service.ProductService;
import lombok.RequiredArgsConstructor;

import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;


import java.util.ArrayList;
import java.util.List;

import java.util.stream.Collectors;

//import thư viện

@Service
@RequiredArgsConstructor
// Service: Xử lý logic nghiệp vụ sản phẩm
public class ProductServiceImpl implements ProductService {

    private final ProductRepository productRepository;

    private final CategoryRepository categoryRepository;
    private final ProductMapper productMapper;

    @Override
    public List<ProductResponse> getAllProductsno() {
        List<Product> p = productRepository.findAll();


        return p.stream().map((c) -> productMapper.toResponse(c)).toList();

    }

    //1product
    @Override
    public ProductDTO get1product(Long id) {
        Product p = productRepository.findById(id).orElseThrow(() -> new NotFoundException("không tìm thấy product"));
        ProductDTO a = productMapper.toDTO(p);
//            Product p= productRepository.findById(id).orElseThrow(() -> new NotFoundException("không tìm thấy product"));

        return a;

    }


    // Tạo phương thức Lấy toàn bộ danh sách sản phẩm
    @Override
    public ApiResponse<PageResponse<ProductResponse>> getAllProducts(List<Long> categoryIds, Pageable pageable) {
        Page<Product> productPage;
        String message;

        if (categoryIds != null && !categoryIds.isEmpty()) {
            message = categoryRepository.findById(categoryIds.get(0))
                    .map(Category::getName)
                    .orElse("Không rõ danh mục");
            productPage = productRepository.findByCategoryIds(categoryIds, pageable);
        } else {
            message = "Tất cả sản phẩm";
            productPage = productRepository.findAll(pageable);
        }

        List<ProductResponse> content = productPage.map(productMapper::toResponse).getContent();
        PageMetaData meta = new PageMetaData(productPage);
        PageResponse<ProductResponse> pageResponse = new PageResponse<>(content, meta);

        return ApiResponse.<PageResponse<ProductResponse>>builder()
                .message(message)
                .data(pageResponse)
                .build();
    }

    // Tạo phương thức thêm sản phẩm mới
    @Override
    public ProductResponse addProduct(ProductDTO product) {

        Product product1 = productMapper.toEntity(product);
        List<Category> ca = categoryRepository.findAllById(product.getCategoryIds());
        if (ca.isEmpty()) {
            throw new NotFoundException("Không tìm thấy loại hàng với các ID: " + product.getCategoryIds());
        }
        product1.setCategories(ca);
        productRepository.save(product1);
        return productMapper.toResponse(product1);
    }

    //cap nhat san pham
    @Override
    public void updateProduct(Long id, ProductDTO product) {

        Product a = productRepository.findById(id).orElseThrow(() -> new NotFoundException("k co san pham id: " + id));
        a.setName(product.getName());
        a.setDescription(product.getDescription());
        a.setQuantity(product.getQuantity());
        a.setPrice(product.getPrice());

        List<Category> ca = categoryRepository.findAllById(product.getCategoryIds());
        if (ca.isEmpty()) {
            throw new NotFoundException("Không tìm thấy loại hàng với các ID: " + product.getCategoryIds());
        }
        a.setCategories(ca);
        productRepository.save(a);

    }

    //capnhat danh muc
    public Product updatecate(Long id, Long cate_id) {
        Product p = productRepository.findById(id).orElseThrow(() -> new NotFoundException("khong tim thay san pham id: " + id));

        Category ca = categoryRepository.findById(cate_id).orElseThrow(() -> new NotFoundException("khong tim thay loai nay"));
        List<Category> cate_hientai = p.getCategories();
        if (cate_hientai == null) {
            cate_hientai = new ArrayList<>();
        }
        if (!cate_hientai.contains(ca)) {
            cate_hientai.add(ca);
            p.setCategories(cate_hientai);
        }
        return productRepository.save(p);
    }


    //xoa
    @Override
    public void deleteproduct(Long id) {
        Product p = productRepository.findById(id).orElseThrow(() -> new NotFoundException("khong tim thay san pham id: " + id));
        productRepository.delete(p);
    }

    public void addmultiproduct(List<ProductDTO> a) {
        List<Product> b = a.stream().map(c -> {
                    Product m = productMapper.toEntity(c);
                    List<Category> ca = categoryRepository.findAllById(c.getCategoryIds());
                    if (ca.isEmpty()) {
                        throw new NotFoundException("Không tìm thấy loại hàng với các ID: " + c.getCategoryIds());
                    }
                    m.setCategories(ca);
                    return m;

                }
        ).collect(Collectors.toList());

        productRepository.saveAll(b);
    }
}


