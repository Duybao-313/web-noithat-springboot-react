import type { ReactNode } from "react";
import SideBar from "../components/SideBar";
import Header from "../components/Header";
type MainLayoutProps = {
  children: ReactNode;
};

const AdminLayout = ({ children }: MainLayoutProps) => {
  return (
    <div className="flex">
      <SideBar />
      <div className="flex-1 bg-gray-100 min-h-screen">
        <Header />
        <main className="p-6">
          {" "}
          <div className="grid grid-cols-3 gap-6">
          </div>
          {children}
        </main>
      </div>
    </div>
  );
};

export default AdminLayout;
