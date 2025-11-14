import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import type { Product } from "../types/Product";
import { getProductById } from "../services/ProductService";
import { useParams } from "react-router-dom";
import ProductRelated from "../components/ProductRelated";
import type { ApiResponse } from "../types/ApiResponse";
import { addCartItem } from "../services/CartService";
import toast from "react-hot-toast";

const ProductDetail = () => {
  const { id } = useParams();
  const queryClient = useQueryClient();
  const mutation = useMutation({
    mutationFn: addCartItem,

    onError: (error) => {
      console.error("Lỗi khi thêm vào giỏ:", error);
    },
  });

  const {
    data: product,
    isLoading,
    isError,
    error,
  } = useQuery<ApiResponse<Product>>({
    queryKey: ["product", id],
    queryFn: () => getProductById(Number(id)),
  });
  if (isLoading) return <p>Đang tải sản phẩm...</p>;
  if (isError) return <p>Lỗi: {(error as Error).message}</p>;

  const handleAddToCart = () => {
   
    const payload:{productId?:number,price?:number,quantity:number} = {
      productId: product?.data.id,
      price: product?.data.price,
      quantity: 1,
    };

    mutation.mutate(payload, {
      onSuccess: () => {
        queryClient.invalidateQueries({ queryKey: ["cart"] });
        toast.success("Đã thêm vào giỏ hàng!");
      },
      onError: () => {
        toast.error("Thêm vào giỏ thất bại!");
      },
    });
  };
  return (
    <div className="pt-6">
      <div className="bg-white">
        {/* Image gallery */}
        <div className="mx-auto mt-6 max-w-2xl sm:px-6 lg:grid lg:max-w-7xl lg:grid-cols-3 lg:gap-8 lg:px-8">
          <img
            alt={product?.data.imageUrl}
            src={product?.data.imageUrl}
            className="row-span-2 aspect-3/4 size-full rounded-lg object-cover max-lg:hidden"
          />
          <img
            alt={product?.data.imageUrl}
            src={product?.data.imageUrl}
            className="col-start-2 aspect-3/2 size-full rounded-lg object-cover max-lg:hidden"
          />
          <img
            alt={product?.data.imageUrl}
            src={product?.data.imageUrl}
            className="col-start-2 row-start-2 aspect-3/2 size-full rounded-lg object-cover max-lg:hidden"
          />
          <img
            alt={product?.data.imageUrl}
            src={product?.data.imageUrl}
            className="row-span-2 aspect-4/5 size-full object-cover sm:rounded-lg lg:aspect-3/4"
          />
        </div>
        {/* Product info */}
        <div className="mx-auto max-w-2xl px-4 pt-10 pb-16 sm:px-6 lg:grid lg:max-w-7xl lg:grid-cols-3 lg:grid-rows-[auto_auto_1fr] lg:gap-x-8 lg:px-8 lg:pt-16 lg:pb-24">
          <div className="lg:col-span-2 lg:border-r lg:border-gray-200 lg:pr-8">
            <h1 className="text-2xl font-bold tracking-tight text-gray-900 sm:text-3xl">
              {product?.data.name}
            </h1>
          </div>

          {/* Options */}
          <div className="mt-4 lg:row-span-3 lg:mt-0">
            <h2 className="font-bold">Thông tin sản phẩm</h2>
            <p className="text-3xl tracking-tight text-gray-900">
              {product?.data.price.toLocaleString()}đ
            </p>

            <form className="mt-10">
              <button
                onClick={handleAddToCart}
                disabled={mutation.isPending}
                type="submit"
                className="mt-10 flex w-full items-center justify-center rounded-md border border-transparent bg-indigo-600 px-8 py-3 text-base font-medium text-white hover:bg-indigo-700 focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 focus:outline-hidden"
              >
                Thêm vào giỏ hàng
              </button>
            </form>
          </div>

          <div className="py-10 lg:col-span-2 lg:col-start-1 lg:border-r lg:border-gray-200 lg:pt-6 lg:pr-8 lg:pb-16">
            {/* Description and details */}
            <div>
              <h2 className="font-bold">Mô tả</h2>

              <div className="space-y-6">
                <p className="text-base text-gray-900">
                  {product?.data.description}
                </p>
              </div>
            </div>
            <div>
              <h2 className="font-bold">Vật liệu</h2>

              <div className="space-y-6">
                <p className="text-base text-gray-900">
                  {product?.data.material}
                </p>
              </div>
            </div>
            <div>
              <h2 className="font-bold">Kích thước</h2>

              <div className="space-y-6">
                <p className="text-base text-gray-900">{product?.data.size}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
      <ProductRelated product={product!.data} />
    </div>
  );
};
export default ProductDetail;
