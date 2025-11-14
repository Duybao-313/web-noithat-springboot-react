const token=localStorage.getItem("jwt")
export const getSummary = async () => {
  const res = await fetch("http://localhost:8080/dashboard", {
    headers: {
      Authorization: `Bearer ${token}`, // ✅ gửi token vào Bearer
    },
  });
  return res.json();
};
