package com.duybaospringboot.store.service.impl;
import com.duybaospringboot.store.dto.category.CategoryDTO;
import com.duybaospringboot.store.response.CategoryResponse;
import com.duybaospringboot.store.exception.AppException;
import com.duybaospringboot.store.exception.ErrorCode;
import com.duybaospringboot.store.exception.NotFoundException;
import com.duybaospringboot.store.mappers.CategoryMapper;
import com.duybaospringboot.store.model.Category;
import com.duybaospringboot.store.repository.CategoryRepository;
import com.duybaospringboot.store.repository.ProductRepository;
import com.duybaospringboot.store.service.CategoryService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
public class CategoryServiceImpl  implements CategoryService {
    @Autowired
    private CategoryRepository caterepo;
    @Autowired
    private ProductRepository productrepo;
    @Autowired
    private CategoryMapper categoryMapper;
    //lay nhieu san pham
    @Override
    public List<CategoryDTO> getallcate(){
        List<CategoryDTO> a=caterepo.findAll().stream().map(dto->categoryMapper.toDTO(dto)).toList();
        return a;
    }
    //lay 1 san pham
    @Override
    public CategoryResponse getcate(Long id) {

        CategoryResponse b;
        b = categoryMapper.toResponse(caterepo.findById(id).orElseThrow(() -> new AppException(ErrorCode.CATEGORY_NOT_FOUND)));
        return b;
    }

    //them
    @Override
    public void addcate(Category a){
        caterepo.save(a);
    }
    //them nhieu
    @Override
    @Transactional
    public  void addmulti(List<Category> a){
        if(a==null||a.isEmpty()){
            throw new NotFoundException("k tim thay list de them");
        }
        caterepo.saveAll(a);
    }
    //xoa cate
//    @Override
    public void deletecate(Long id){

//        caterepo.findById(id).orElseThrow(()-> new NotFoundException("khong tim thay loai hang id:"+id));
//        List<Product> a=productrepo.findByCategoryId(id);
//        if(a.isEmpty()){
//            caterepo.deleteById(id);
//        }
//        else throw new BadRequestException("khong the xoa loai hang");

    }

}
