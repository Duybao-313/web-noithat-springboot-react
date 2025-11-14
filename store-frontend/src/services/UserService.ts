import type { User } from "../types/User";
import type { UserRegisterRequest } from "../types/UserRegisterRequest";
import type { UserUpdateInfoRequest } from "../types/UserUpdateInfoRequest";

export const getUserInfo = async (): Promise<User> => {
  const token = localStorage.getItem("jwt");
  if (!token) {
    throw new Error("loi");
  }
  const res = await fetch("http://localhost:8080/api/users/me", {
    headers: {
      Authorization: `Bearer ${token}`, // ✅ gửi token vào Bearer
    },
  });

  console.log("Status", res.status);
  if (!res.ok) {
    const errorText = await res.text();
    console.error("Lỗi chi tiết từ server:", errorText);
    throw new Error("Lỗi khi gọi API");
  } else return res.json();
};

export const handleLogin = async (data: {
  username: string;
  password: string;
}) => {
  const res = await fetch("http://localhost:8080/auth/login", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });

  if (res.ok) {
    const result=await res.json();
    return result;
  }
};

export const register = async (data: UserRegisterRequest) => {
  try {
    const res = await fetch("http://localhost:8080/auth/register", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });

    if (!res.ok) {
      const errorText = await res.text();
      throw new Error(`Đăng ký thất bại: ${errorText}`);
    }

    return await res.json(); // hoặc res.text() nếu server trả về plain text
  } catch (error) {
    console.error("Lỗi khi đăng ký:", error);
    throw error;
  }
};
export const UpdateInfo = async (data: UserUpdateInfoRequest,user_id:number) => {
  try {
    const res = await fetch(`http://localhost:8080/api/users/${user_id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });

    if (!res.ok) {
      const errorText = await res.text();
      throw new Error(`Đăng ký thất bại: ${errorText}`);
    }

    return await res.json(); // hoặc res.text() nếu server trả về plain text
  } catch (error) {
    console.error("Lỗi khi đăng ký:", error);
    throw error;
  }
};
  export const admin=async(token:string|null)=>{

    const res =await fetch("http://localhost:8080/admin/dashboard",{
      headers:{Authorization: `Bearer ${token}`}
    });
    return await res.json();
 
  }
