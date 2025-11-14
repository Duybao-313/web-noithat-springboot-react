const token=localStorage.getItem("jwt")
export const createOrder = async () => {
  const res = await fetch("http://localhost:8080/api/orders/create", {
    method:"POST",
    headers: {
      Authorization: `Bearer ${token}`, // ✅ gửi token vào Bearer
    },
  });
  return res.json();
};

export const getOrdersByUser = async () => {
  const res = await fetch("http://localhost:8080/api/orders", {
    method:"GET",
    headers: {
      Authorization: `Bearer ${token}`, // ✅ gửi token vào Bearer
    },
  });
  return res.json();
};

