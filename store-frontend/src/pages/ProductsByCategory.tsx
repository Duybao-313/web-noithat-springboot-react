import { useParams } from "react-router-dom";
import ProductCard from "../components/ProductCard";
import { usePaginatedProducts } from "../hooks/usePaginatedProducts";
import { Pagination } from "../components/Pagination";
import { useEffect, useState } from "react";


const ProductsByCategory = () => {
  const { id } = useParams();
  const categoryIds = id && !isNaN(Number(id)) ? [parseInt(id)] : [];
  const [page, setPage] = useState(0);
    useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [page]);

  const {
    data: products,
    isLoading,
    isError,
    error,
  } = usePaginatedProducts({categoryIds:categoryIds});
  if (isLoading) return <p>Đang tải sản phẩm...</p>;
  if (isError) return <p>Lỗi: {(error as Error).message}</p>;
  const meta=products?.data?.metadata;
console.log("tets")
  console .log(products)
  return (
    <div className="bg-white">
      <div className="mx-auto max-w-2xl px-4 py-16 sm:px-6 sm:py-24 lg:max-w-7xl lg:px-8">
        <h2 className="text-2xl font-bold tracking-tight text-gray-900">
          Tất cả sản phẩm  ({products?.message}) 
        </h2>

        <div className="mt-6 grid grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-4 xl:gap-x-8">
          {products?.data.content.map((product) => (
            <ProductCard key={product.id} product={product} />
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

export default ProductsByCategory;
