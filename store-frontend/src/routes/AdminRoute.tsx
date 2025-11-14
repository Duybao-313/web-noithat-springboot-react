import { useQuery } from "@tanstack/react-query";
import { Navigate } from "react-router-dom";
import { admin } from "../services/UserService";
import type { JSX } from "react";

const AdminRoute = ({ children }: { children: JSX.Element }) => {
  const token = localStorage.getItem("jwt");

  const { data, isLoading, isError } = useQuery({
    queryKey: ["check-admin", token],
    queryFn: () => admin(token),
    enabled: !!token, // chỉ chạy nếu có token
    staleTime: 5 * 60 * 1000, // cache 5 phút
  });

  if (isLoading) {
    return <div>Đang kiểm tra quyền truy cập...</div>;
  }

  if (isError || !data?.isAdmin) {
    return <Navigate to="/unauthorized" />;
  }

  return children;
};
export default AdminRoute;