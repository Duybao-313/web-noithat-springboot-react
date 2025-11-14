import { Link } from "react-router-dom";
import type { Product } from "../types/Product";
import { addCartItem } from "../services/CartService";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useState } from "react";
import toast from "react-hot-toast";

type Props = {
  product: Product;
};

const ProductCard = ({ product }: Props) => {
  const queryClient = useQueryClient();
  const [quantity, setQuantity] = useState(1);

  const mutation = useMutation({
    mutationFn: addCartItem,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["cart"] }); 
      console.log("Thêm vào giỏ thành công:", product);
    },
    onError: (error) => {
      console.error("Lỗi khi thêm vào giỏ:", error);
    },
  });

  const handleAddToCart = () => {
    mutation.mutate({
      productId: product.id,
      price: product.price,
      quantity,
    });
    if(localStorage.getItem("jwt")){
    toast("✅ Success")

    }else
    toast("VUI LÒNG ĐĂNG NHẬP")
  };
  const increase = () => setQuantity((q) => q + 1);
  const decrease = () => setQuantity((q) => (q > 1 ? q - 1 : 1));
  return (
    <div
      key={product.id}
      className="group relative border rounded-lg p-4 shadow hover:shadow-md transition"
    >
      <Link to={`/products/${product.id}`}>
        <img
          src={product.imageUrl}
          alt={product.name}
          className="aspect-square w-full rounded-md bg-gray-200 object-cover group-hover:opacity-75 lg:aspect-auto lg:h-80"
        />
        <div className="mt-4 flex justify-between items-start">
          <h3 className="text-sm text-gray-700 font-medium">{product.name}</h3>
          <p className="text-sm font-semibold text-gray-900">
            {product.price.toLocaleString()}đ
          </p>
        </div>
      </Link>
      <div className="mt-4 flex items-center gap-2">
        <button
          onClick={decrease}
          className="px-2 py-1 bg-gray-200 rounded hover:bg-gray-300"
        >
          -
        </button>
        <span className="text-sm font-medium">{quantity}</span>
        <button
          onClick={increase}
          className="px-2 py-1 bg-gray-200 rounded hover:bg-gray-300"
        >
          +
        </button>
      </div>
      <p className="text-sm font-semibold text-gray-900">
           SL: {product.quantity}
          </p>

      <button
        onClick={handleAddToCart}
        disabled={mutation.isPending}
        className="mt-4 w-full bg-blue-600 text-white text-sm font-medium py-2 px-4 rounded hover:bg-blue-700 transition"
      >
        {mutation.isPending ? "Đang thêm..." : "Thêm vào giỏ hàng"}
      </button>
    </div>
  );
};

export default ProductCard;
