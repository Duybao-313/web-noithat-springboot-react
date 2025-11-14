
import {  useMutation } from "@tanstack/react-query";
import { editProduct } from "../services/ProductService";
import type { ProductRequest } from "../types/ProductRequest";

export const useEditProduct = () => {
  return useMutation({
    mutationFn:({request,id}:{request:ProductRequest;id:number}) =>editProduct(request,id),
  });
};