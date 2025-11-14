
import { useMutation } from "@tanstack/react-query";
import { createProduct } from "../services/ProductService";

export const useCreateProduct = () => {
  return useMutation({
    mutationFn: createProduct,
  });
};