package com.duybaospringboot.store.exception;

public enum ErrorCode {
    PRODUCT_NOT_FOUND("Sản phẩm không tồn tại"),
    USER_NOT_FOUND("Người dùng không tồn tại"),
    ROLE_NOT_FOUND("ROLE khong ton tai"),
    CATEGORY_NOT_FOUND("DANH MUC khong ton tai"),
    CART_EMPTY("GIO HANG BI TRONG");


    private final String message;

    ErrorCode(String message) {
        this.message = message;
    }

    public String getMessage() {
        return message;
    }
}