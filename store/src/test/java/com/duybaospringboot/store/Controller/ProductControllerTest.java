package com.duybaospringboot.store.Controller;

import com.duybaospringboot.store.dto.product.ProductDTO;
import com.duybaospringboot.store.response.ProductResponse;
import com.duybaospringboot.store.service.ProductService;
import com.fasterxml.jackson.databind.ObjectMapper;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.mockito.ArgumentMatchers;
import org.mockito.Mockito;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.boot.test.mock.mockito.MockBean;
import org.springframework.http.MediaType;
import org.springframework.test.web.servlet.MockMvc;
import org.springframework.test.web.servlet.request.MockMvcRequestBuilders;
import org.springframework.test.web.servlet.result.MockMvcResultMatchers;


@SpringBootTest
@AutoConfigureMockMvc
public class ProductControllerTest {
    @Autowired
    private MockMvc mockMvc;
    @MockBean
    private ProductService productService;

    private ProductDTO productDTO;
    private ProductResponse productResponse;
    @BeforeEach
    void  initData(){
        productDTO=ProductDTO.builder()
                .price(12312)
                .size("123")
                .description("")
                .imageUrl("")
                .material("")
                .name("Ghế Sofa Góc L")
                .categoryIds(null)
                .quantity(13)
                .build();
        productResponse=ProductResponse.builder()
                .id(9L)
                .price(12312)
                .size("123")
                .description("")
                .imageUrl("")
                .material("")
                .name("Ghế Sofa Góc L")
                .categoryIds(null)
                .quantity(13)
                .build();
    }



    @Test
    void addProduct()throws Exception{
        ObjectMapper objectMapper=new ObjectMapper();
        String content=objectMapper.writeValueAsString(productDTO);

        Mockito.when(productService.addProduct(ArgumentMatchers.any()))
                        .thenReturn(productResponse);


        mockMvc.perform(MockMvcRequestBuilders
                .post("/api/products")
                .contentType(MediaType.APPLICATION_JSON_VALUE)
                .content(content))
                .andExpect((MockMvcResultMatchers.status().isOk()))
                .andExpect(MockMvcResultMatchers.jsonPath("code").value(200));

    }
}
