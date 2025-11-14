import { useQuery } from "@tanstack/react-query";
import ProductForm from "../../components/ProductForm";
import { useCreateProduct } from "../../hooks/useCreateProduct";
import type { Category } from "../../types/Category";
import { getCategories } from "../../services/CategoryService";
import type { ProductRequest } from "../../types/ProductRequest";

const CreateProduct = () => {
  const createProduct = useCreateProduct();

  const {
    data: categories,
    isLoading,
    isError,
  } = useQuery<Category[]>({
    queryKey: ["categories"],
    queryFn: getCategories,
  });

  const handleSubmit = (form:ProductRequest) => {
    createProduct.mutate(form, {
      onSuccess: () => alert("Thêm sản phẩm thành công"),
      onError: (err) => alert("Lỗi: " + err.message),
    });
  };

  if (isLoading) return <div>Đang tải danh mục...</div>;
  if (isError || !categories) return <div>Lỗi khi tải danh mục</div>;

  return (
    <div className="p-6 max-w-4xl mx-auto">

      <ProductForm categories={categories} onSubmit={handleSubmit} />
    </div>
  );
};

export default CreateProduct;