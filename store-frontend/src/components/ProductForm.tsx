import { useState, useEffect } from "react";
import type { ProductRequest } from "../types/ProductRequest";
import type { Category } from "../types/Category";

type ProductFormProps = {
  initialValues?: ProductRequest;
  categories: Category[];
  onSubmit: (form: ProductRequest) => void;
};

const ProductForm = ({
  initialValues,
  categories,
  onSubmit,
}: ProductFormProps) => {
  const [form, setForm] = useState({
    name:initialValues?.name || "",
    description: "",
    price: 0,
    quantity: 0,
    imageUrl: "",
    size: "",
    material: "",
    categoryIds: [] as number[],
  });

  useEffect(() => {
    if (initialValues) {
      setForm((prev) => ({
        ...prev,
        ...initialValues,
        categoryIds: initialValues.categoryIds ?? [],
      }));
    }
  }, [initialValues]);

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >
  ) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleCategoryChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const selected = Array.from(e.target.selectedOptions).map((opt) =>
      Number(opt.value)
    );
    setForm((prev) => ({ ...prev, categoryIds: selected }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(form);
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="max-w-2xl mx-auto p-6 bg-white shadow rounded space-y-4"
    >
      <h2 className="text-xl font-bold text-gray-800">
        {initialValues ? "Cập nhật sản phẩm" : "Thêm sản phẩm"}
      </h2>

      {/* Các trường giống như form trước, giữ nguyên style và logic */}
      {/* Ví dụ: */}
      <div>
        <label className="block font-medium text-gray-700">
          Tên sản phẩm <span className="text-red-500">*</span>
        </label>
        <input
          type="text"
          name="name"
          value={form.name}
          onChange={handleChange}
          required
          className="mt-1 w-full border rounded px-3 py-2"
        />
      </div>
      <div>
        <label className="block font-medium text-gray-700">
          Giá sản phẩm <span className="text-red-500">*</span>
        </label>
        <input
          type="number"
          name="price"
          value={form.price}
          onChange={handleChange}
          required
          className="mt-1 w-full border rounded px-3 py-2"
        />
      </div>
      <div>
        <label className="block font-medium text-gray-700">
          Số lượng sản phẩm <span className="text-red-500">*</span>
        </label>
        <input
          type="number"
          name="quantity"
          value={form.quantity}
          onChange={handleChange}
          required
          className="mt-1 w-full border rounded px-3 py-2"
        />
      </div>
      <div>
        <label className="block font-medium text-gray-700">
          Kích thước sản phẩm
        </label>
        <input
          type="text"
          name="size"
          value={form.size}
          onChange={handleChange}
          className="mt-1 w-full border rounded px-3 py-2"
        />
      </div>
      <div>
        <label className="block font-medium text-gray-700">
          Đường dẫn hình ảnh sản phẩm
        </label>
        <input
          type="link"
          name="imageUrl"
          value={form.imageUrl}
          onChange={handleChange}
          className="mt-1 w-full border rounded px-3 py-2"
        />
      </div>
      <div>
        <label className="block font-medium text-gray-700">
          Chất liệu sản phẩm
        </label>
        <input
          type="text"
          name="material"
          value={form.material}
          onChange={handleChange}
          className="mt-1 w-full border rounded px-3 py-2"
        />
      </div>
      <div>
        <label className="block font-medium text-gray-700">
          Mô tả sản phẩm
        </label>
        <input
          type="text"
          name="description"
          value={form.description}
          onChange={handleChange}
          className="mt-1 w-full border rounded px-3 py-2"
        />
      </div>
      <div className="mt-2 text-sm text-gray-600">
        Đã chọn:{" "}
        {form.categoryIds
          .map((id) => {
            const cat = categories.find((c) => c.id === id);
            return cat?.name;
          })
          .join(", ")}
      </div>
      <div>
        <label className="block font-medium text-gray-700">
          Loại hàng <span className="text-red-500">*</span>
        </label>
        <select
          multiple
          name="categoryIds"
          value={form.categoryIds.map(String)}
          onChange={handleCategoryChange}
          required
          className="mt-1 w-full border rounded px-3 py-2"
        >
          {categories.map((cat) => (
            <option key={cat.id} value={cat.id}>
              {cat.name}
            </option>
          ))}
        </select>
      </div>

      <button
        type="submit"
        className="w-full bg-blue-600 text-white py-2 px-4 rounded hover:bg-blue-700 transition"
      >
        {initialValues ? "Cập nhật" : "Thêm mới"}
      </button>
    </form>
  );
};

export default ProductForm;
