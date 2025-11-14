package com.duybaospringboot.store.model;

import lombok.Data;
import org.springframework.data.domain.Page;

@Data

public class PageMetaData<T> {
    private int currentPage;
    private int pageSize;
    private int totalPages;
    private long totalElements;
    private boolean isFirst;
    private boolean isLast;

    public PageMetaData(Page page) {
        this.currentPage = page.getNumber();
        this.pageSize = page.getSize();
        this.totalPages = page.getTotalPages();
        this.totalElements = page.getTotalElements();
        this.isFirst = page.isFirst();
        this.isLast = page.isLast();
    }

    // Getters and setters
}
