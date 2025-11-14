import { useQuery } from "@tanstack/react-query";
import { getUserInfo } from "../services/UserService";
import type { User } from "../types/User";

const Header = () => {
    const { data: user } = useQuery<User>({
    queryKey: ["user"],
    queryFn: getUserInfo,
  });
  return (
    <header className="bg-white shadow px-6 py-4 flex justify-between items-center">
      <h1 className="text-xl font-semibold">Dashboard</h1>
      <div className="flex items-center space-x-4 text-gray-600">
        <span>Admin: {user?.fullName}</span>
        <span className="border-l h-5"></span>
        <span>Đăng xuất</span>
      </div>
    </header>
  );
};

export default Header;