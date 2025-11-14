import { useQuery } from "@tanstack/react-query";
import ProductForm from "../../components/ProductForm";
import type { Category } from "../../types/Category";
import { getCategories } from "../../services/CategoryService";
import type { ProductRequest } from "../../types/ProductRequest";
import { useParams } from "react-router-dom";
import { getProductById } from "../../services/ProductService";
import type { Response } from "../../types/ApiResponse";
import { useEditProduct } from "../../hooks/useEditProduct";

const EditProduct = () => {
  const editProduct = useEditProduct();
  const { id } = useParams();
  const {
    data: categories,
    isLoading,
    isError,
  } = useQuery<Category[]>({
    queryKey: ["categories"],
    queryFn: getCategories,
  });
  const { data: product } = useQuery<Response<ProductRequest>>({
    queryKey: ["product"],
    queryFn: () => getProductById(Number(id)),
  });
  const handleSubmit = (form: ProductRequest) => {
    editProduct.mutate(
      { request: form, id: Number(id) },
      {
        onSuccess: () => alert("Thêm sản phẩm thành công"),
        onError: (err) => alert("Lỗi: " + err.message),
      }
    );
  };

  if (isLoading) return <div>Đang tải danh mục...</div>;
  if (isError || !categories) return <div>Lỗi khi tải danh mục</div>;

  return (
    <div className="p-6 max-w-4xl mx-auto">
      <ProductForm
        categories={categories}
        initialValues={product?.data}
        onSubmit={handleSubmit}
      />
    </div>
  );
};

export default EditProduct;
