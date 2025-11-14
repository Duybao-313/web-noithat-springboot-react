import { useQuery } from "@tanstack/react-query";

import type { Product } from "../types/Product";
import { getProductsByCategoryIds } from "../services/ProductService";
import { Link } from "react-router-dom";
import type { ApiResponse } from "../types/ApiResponse";
import type { PageResponse } from "../types/PageResponse";
type props = {
  product: Product;
};

const ProductRelated = ({ product }: props) => {
  console.log(product.categoryIds);

  const {
    data: products,
    isLoading,
    isError,
    error,
  } = useQuery<ApiResponse<PageResponse<Product>>>({
    queryKey: ["ProductsByCategoryId", product.categoryIds],
    queryFn: () => getProductsByCategoryIds(product.categoryIds),
    enabled: product.categoryIds.length > 0,
  });
  if (isLoading) return <p>Đang tải sản phẩm...</p>;
  if (isError) return <p>Lỗi: {(error as Error).message}</p>;

  return (
    <div className="bg-white">
      <div className="mx-auto max-w-2xl px-4 py-16 sm:px-6 sm:py-24 lg:max-w-7xl lg:px-8">
        <h2 className="text-2xl font-bold tracking-tight text-gray-900">
          Sản phẩm liên quan
        </h2>

        <div className="mt-6 grid grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-4 xl:gap-x-8">
          {products?.data.content.map((product) => (
            <Link to={`/products/${product.id}`}>
              <div key={product.id} className="group relative">
                <img
                  // alt={product.imageAlt}
                  src={product.imageUrl}
                  className="aspect-square w-full rounded-md bg-gray-200 object-cover group-hover:opacity-75 lg:aspect-auto lg:h-80"
                />

                <div className="mt-4 flex justify-between">
                  <div>
                    <h3 className="text-sm text-gray-700">
                      <span aria-hidden="true" className="absolute inset-0" />
                      {product?.name}
                    </h3>
                    <p className="mt-1 text-sm text-gray-500">
                      {product.material}
                    </p>
                  </div>
                  <p className="text-sm font-medium text-gray-900">
                    {product.price}
                  </p>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ProductRelated;
