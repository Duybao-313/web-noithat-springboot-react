package com.duybaospringboot.store.exception;


public class BadRequestException extends RuntimeException {
    public BadRequestException(String message){
        super(message);
    }
}
