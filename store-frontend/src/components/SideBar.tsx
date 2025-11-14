import { Link } from "react-router-dom";

const SideBar = () => {
  return (
    <div className="w-64 h-screen bg-gray-800 text-white flex flex-col p-4">
      <h2 className="text-2xl font-bold mb-6">Admin Panel</h2>
      <nav className="flex flex-col gap-4">
        <Link to={"/admin"} className="hover:text-gray-300">Dashboard</Link>
         <Link to={"/admin/Users"} className="hover:text-gray-300">Users</Link>
         <Link to={"/admin/Products"} className="hover:text-gray-300">Products</Link>
        <Link to={"/admin/Orders"} className="hover:text-gray-300">Orders</Link>
      </nav>
    </div>
  );
};

export default SideBar;