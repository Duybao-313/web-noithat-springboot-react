export const getCategories=async()=>{
const res=await fetch("http://localhost:8080/api/categories");
console.log("status:"+res.status);
    if (!res.ok) {
  const errorText = await res.text();
  console.error("Lỗi chi tiết từ server:", errorText);
  throw new Error("Lỗi khi gọi API");
}
return res.json();
}
export const getCategoryName=async(id:number)=>{
const res=await fetch(`http://localhost:8080/api/categories/${id}`);
console.log("status:"+res.status);
    if (!res.ok) {
  const errorText = await res.text();
  console.error("Lỗi chi tiết từ server:", errorText);
  throw new Error("Lỗi khi gọi API");
}
return res.json();
}