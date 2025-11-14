import { useMutation } from "@tanstack/react-query";
import { deleteProduct } from "../services/ProductService";

export const useDeleteProduct = () => {


  return useMutation({
    mutationFn: (id: number) => deleteProduct(id),
   
  });
};