import { useQuery } from "@tanstack/react-query";
import type { Response } from "../types/ApiResponse";
import { getSummary } from "../services/DashboardService";
import { Link } from "react-router-dom";
import type { DashboardType } from "../types/DashboardType";

const Dashboard = () => {
  const { data: dashboardData } = useQuery<Response<DashboardType>>({
    queryKey: ["dashboard"],
    queryFn: getSummary,
  });
  return (
    <div className="grid grid-cols-3 gap-6">
      <Link to="/admin/orders" className="bg-white p-4 shadow rounded">
        🛒 Tổng đơn hàng: 0{/*dashboardData?.data.totalOrders*/}{" "}
      </Link>
      <Link to="/admin/products" className="bg-white p-4 shadow rounded">
        📦 Sản phẩm: {dashboardData?.data.totalProducts}
      </Link>
      <Link to="/admin/Users" className="bg-white p-4 shadow rounded">
        👥 Người dùng: {dashboardData?.data.totalUsers}{" "}
      </Link>
    </div>
  );
};

export default Dashboard;
