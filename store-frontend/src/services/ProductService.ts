import type { ProductRequest } from "../types/ProductRequest";
const token = localStorage.getItem("jwt");
//lay tat ca san pham
export const getProducts = async (options?: {
  page?: number;
  size?: number;
  sort?: string;
  categoryIds?: number[];
}) => {
  const params = new URLSearchParams();

  // Tự động thêm nếu có
  if (options?.page !== undefined)
    params.append("page", options.page.toString());
  if (options?.size !== undefined)
    params.append("size", options.size.toString());
  if (options?.sort) params.append("sort", options.sort);

  // Thêm nhiều categoryId nếu có
  options?.categoryIds?.forEach((id) => {
    params.append("categoryId", id.toString());
  });

  const url = `http://localhost:8080/api/products?${params.toString()}`;
  const res = await fetch(url);

  console.log("Status:", res.status);
  if (!res.ok) {
    const errorText = await res.text();
    console.error("Lỗi chi tiết từ server:", errorText);
    throw new Error("Lỗi khi gọi API");
  }

  return res.json();
};

//lay san pham theo id
export const getProductById = async (id: number) => {
  const res = await fetch(`http://localhost:8080/api/products/${id}`);
  console.log("Status:", res.status);
  if (!res.ok) {
    const errorText = await res.text();
    console.error("Lỗi chi tiết từ server:", errorText);
    throw new Error("Lỗi khi gọi API");
  }
  return res.json();
};
// lay san pham theo loai
export const getProductsByCategoryIds = async (ids: number[]) => {
  const ds = ids.map((id) => `categoryId=${id}`).join("&");
  const res = await fetch(`http://localhost:8080/api/products?${ds}`);
  console.log("Status", res.status);
  if (!res.ok) {
    const errorText = await res.text();
    console.error("Lỗi chi tiết từ server:", errorText);
    throw new Error("Lỗi khi gọi API");
  }
  return res.json();
};
//them san pham
export const createProduct = async (request: ProductRequest) => {
  const res = await fetch(`http://localhost:8080/api/products`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(request),
  });
  console.log("Status", res.status);
  if (!res.ok) {
    const errorText = await res.text();
    console.error("Lỗi chi tiết từ server:", errorText);
    throw new Error("Lỗi khi gọi API");
  }
  return res.json();
};
//xoa
export const deleteProduct = async (id: number) => {
  const res = await fetch(`http://localhost:8080/api/products/${id}`, {
    method: "DELETE",
     headers: {
      Authorization: `Bearer ${token}`,
    }
  });

  if (!res.ok) {
    const errorText = await res.text();
    console.error("Lỗi chi tiết từ server:", errorText);
    throw new Error("Lỗi khi gọi API");
  }
  return res.json();
};
//edit
export const editProduct = async (request:ProductRequest,id:number) => {
  const res = await fetch(`http://localhost:8080/api/products/${id}`, {
      method: "PUT",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(request),
  });

  if (!res.ok) {
    const errorText = await res.text();
    console.error("Lỗi chi tiết từ server:", errorText);
    throw new Error("Lỗi khi gọi API");
  }
  return res.json();
};
