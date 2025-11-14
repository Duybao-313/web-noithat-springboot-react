import { useQuery, type UseQueryOptions } from "@tanstack/react-query";
import type { Product } from "../types/Product";
import type { ApiResponse } from "../types/ApiResponse";
import type { PageResponse } from "../types/PageResponse";
import { getProducts } from "../services/ProductService";

type UsePaginatedProductsOptions = {
  page?: number;
  size?: number;
  sort?: string;
  categoryIds?: number[];
};

export const usePaginatedProducts = (options?: UsePaginatedProductsOptions) => {
  const { page = 0, size = 8, sort, categoryIds } = options ?? {};

  return useQuery<ApiResponse<PageResponse<Product>>, Error>({
    queryKey: ["products", page, size, sort, categoryIds],
    queryFn: () => getProducts({ page, size, sort, categoryIds }),
    keepPreviousData: true,
  } as UseQueryOptions<ApiResponse<PageResponse<Product>>, Error>);
};
