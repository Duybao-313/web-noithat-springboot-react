import { PencilSquareIcon, TrashIcon } from "@heroicons/react/24/outline";

import { Link } from "react-router-dom";
import { Pagination } from "../../components/Pagination";
import { usePaginatedProducts } from "../../hooks/usePaginatedProducts";
import { useEffect, useState } from "react";
import { useDeleteProduct } from "../../hooks/useDeleteProduct";
import { useQueryClient } from "@tanstack/react-query";

const Products = () => {
  const { mutate: deleteProduct } = useDeleteProduct();

  const [page, setPage] = useState(0);
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [page]);
  const queryClient = useQueryClient();
  const {
    data: products,
    isLoading,
    isError,
    error,
  } = usePaginatedProducts({ page });
  console.log(products);

  if (isLoading) return <p>Đang tải sản phẩm...</p>;
  if (isError) return <p>Lỗi: {(error as Error).message}</p>;
  const meta = products?.data?.metadata;

  return (
    <div className="p-6 w-full mx-auto">
      <h2 className="text-2xl font-bold mb-4">Danh sách sản phẩm</h2>
      <div className="mt-6 flex justify-start">
        <Link
          to="/admin/products/add"
          className="bg-blue-600 text-white px-6 py-3 rounded-full cursor-pointer hover:bg-blue-700 transition"
        >
          Thêm sản phẩm
        </Link>
      </div>

      <table className="w-full bg-white shadow rounded text-sm">
        <thead>
          <tr className="bg-gray-100 text-left">
            <th className="p-3">Ảnh</th>
            <th className="p-3">Tên</th>
            <th className="p-3">Mô tả</th>
            <th className="p-3">Giá</th>
            <th className="p-3">Số lượng</th>
            <th className="p-3">Kích thước</th>
            <th className="p-3">Chất liệu</th>
            <th className="p-3">Danh mục</th>
            <th className="p-3">Chức năng</th>
          </tr>
        </thead>
        <tbody>
          {products?.data.content.map((p) => (
            <tr key={p.id} className="border-t">
              <td className="p-3">
                <img
                  src={p.imageUrl}
                  alt={p.name}
                  className="w-16 h-16 object-cover rounded"
                />
              </td>
              <td className="p-3 font-medium">{p.name}</td>
              <td className="p-3">{p.description}</td>
              <td className="p-3">{p.price.toLocaleString()} đ</td>
              <td className="p-3">{p.quantity}</td>
              <td className="p-3">{p.size}</td>
              <td className="p-3">{p.material}</td>
              <td className="p-3">{p.categoryIds.join(", ")}</td>
              <td className="p-3 space-x-2 flex items-center">
                <Link to={`/admin/products/${p.id} `}className="text-blue-600 hover:underline inline-flex items-center gap-1">
                  <PencilSquareIcon className="w-4 h-4" />
                  Sửa
                </Link>
                <button
                  className="text-red-600 hover:underline inline-flex items-center gap-1"
                  onClick={() =>
                    deleteProduct(p.id, {
                      onSuccess: () => {
                        queryClient.invalidateQueries({
                          predicate: (query) =>
                            query.queryKey[0] === "products",
                        });
                      },
                    })
                  }
                >
                  <TrashIcon className="w-4 h-4" />
                  Xóa
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      <Pagination
        currentPage={meta?.currentPage ?? 0}
        totalPages={meta?.totalPages ?? 1}
        onPageChange={setPage}
      />
    </div>
  );
};

export default Products;
