import type { CartItemRequest } from "../types/CartItemRequest";

const token=localStorage.getItem("jwt");
export const addCartItem = async (request: CartItemRequest) => {
  const res = await fetch(`http://localhost:8080/api/carts/additem`, {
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
export const getCartByUser = async () => {
  const res = await fetch(`http://localhost:8080/api/carts/user`, {
   
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
  
  });
  console.log("Status", res.status);
  if (!res.ok) {
    const errorText = await res.text();
    console.error("Lỗi chi tiết từ server:", errorText);
    throw new Error("Lỗi khi gọi API");
  }
  return res.json();
};
