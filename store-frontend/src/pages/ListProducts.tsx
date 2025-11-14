import ProductCard from "../components/ProductCard";

import { Pagination } from "../components/Pagination";
import { useEffect, useState } from "react";
import { usePaginatedProducts } from "../hooks/usePaginatedProducts";

const ListProducts = () => {
  const [page, setPage] = useState(0);
  const [showFilter, setShowFilter] = useState(false);
const [sortBy, setSortBy] = useState(""); // "price", "name", "quantity"
    useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [page]);
 
  const {
    data: products,
    isLoading,
    isError,
    error,
  } = usePaginatedProducts({page,sort:sortBy});
  ;
   console.log(products)

  if (isLoading) return <p>Đang tải sản phẩm...</p>;
  if (isError) return <p>Lỗi: {(error as Error).message}</p>;
  const meta=products?.data?.metadata;
  return (
    <div className="bg-white">
      <div className="mx-auto max-w-2xl px-4 py-16 sm:px-6 sm:py-24 lg:max-w-7xl lg:px-8">
        <h2 className="text-2xl font-bold tracking-tight text-gray-900">
          Tất cả sản phẩm
        </h2>
        <div className="relative inline-block text-left mb-4">
<button
  onClick={() => setShowFilter(!showFilter)}
  className="inline-flex items-center gap-2 rounded-md border border-gray-300 bg-white px-4 py-2 text-sm font-medium text-gray-700 shadow-sm hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-indigo-500"
>
  <svg
    xmlns="http://www.w3.org/2000/svg"
    className="h-4 w-4 text-gray-500"
    fill="none"
    viewBox="0 0 24 24"
    stroke="currentColor"
  >
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2a1 1 0 01-.293.707L14 13.414V19a1 1 0 01-1.447.894l-4-2A1 1 0 018 17v-3.586L3.293 6.707A1 1 0 013 6V4z" />
  </svg>
  Bộ lọc
</button>
  

  {showFilter && (
    <div className="absolute z-10 mt-2 w-40 rounded-md bg-white shadow-lg ring-1 ring-black ring-opacity-5">
      <div className="py-1">
        <button
          onClick={() => setSortBy("price")}
          className="block w-full px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
        >
          Giá
        </button>
        <button
          onClick={() => setSortBy("name")}
          className="block w-full px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
        >
          Tên
        </button>
        <button
          onClick={() => setSortBy("quantity")}
          className="block w-full px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
        >
          Số lượng
        </button>
         <button
          onClick={() => setSortBy("")}
          className="block w-full px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
        >
          Xóa bộ lọc
        </button>
      </div>
    </div>
  )}
</div>

        <div className="mt-6 grid grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-4 xl:gap-x-8">
          {products?.data.content.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
        
      <Pagination
  currentPage={meta?.currentPage ?? 0}
  totalPages={meta?.totalPages ?? 1}
  onPageChange={setPage}
/>
      </div>
    </div>
  );
};
export default ListProducts;
