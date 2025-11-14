import { Route, Routes } from "react-router-dom";
import ClientLayout from "../layout/ClientLayout";
import ListProducts from "../pages/ListProducts";
import ProductDetail from "../pages/ProductDetail";
import Login from "../pages/Login";
import Home from "../pages/Home";
import ProductsByCategory from "../pages/ProductsByCategory";
import Register from "../pages/Register";
import AdminRoute from "./AdminRoute";
import Information from "../pages/Information";
import AdminLayout from "../layout/AdminLayout";
import Dashboard from "../components/Dashboard";
import Products from "../pages/admin/Products";
import Unauthorized from "../pages/admin/Unauthorized";
import CreateProduct from "../pages/admin/CreateProduct";
import EditProduct from "../pages/admin/EditProduct";
import OrderHistoryPage from "../pages/OrdersPage";
function AppRoutes() {
  return (
    <Routes>
      <Route
        path="/"
        element={
          <ClientLayout>
            <Home />
          </ClientLayout>
        }
      />
      <Route
        path="/products"
        element={
          <ClientLayout>
            <ListProducts />
          </ClientLayout>
        }
      />
      <Route
        path="/products/:id"
        element={
          <ClientLayout>
            <ProductDetail />
          </ClientLayout>
        }
      />

      <Route
        path="/login"
        element={
          <ClientLayout>
            <Login />
          </ClientLayout>
        }
      />
      <Route
        path="/information/:id"
        element={
          <ClientLayout>
            <Information />
          </ClientLayout>
        }
      />
      <Route
        path="/products/category/:id"
        element={
          <ClientLayout>
            <ProductsByCategory />
          </ClientLayout>
        }
      />

      <Route
        path="/register"
        element={
          <ClientLayout>
            <Register />
          </ClientLayout>
        }
      />
      <Route
        path="/Order"
        element={
          <ClientLayout>
            <OrderHistoryPage />
          </ClientLayout>
        }
      />
      {/* ADMIN ROUTE---------------------------------------------------------------------------------- */}
      <Route
        path="/admin"
        element={
          <AdminRoute>
            <AdminLayout>
              <Dashboard/>
            </AdminLayout>
          </AdminRoute>

        }
      
      />
       <Route
        path="/admin/products"
        element={
          <AdminRoute>
            <AdminLayout>
              <Products/>
            </AdminLayout>
          </AdminRoute>

        }/>
            <Route
        path="/admin/products/add"
        element={
          <AdminRoute>
            <AdminLayout>
              <CreateProduct/>
            </AdminLayout>
          </AdminRoute>

        }/>
        <Route
        path="/admin/products/:id"
        element={
          <AdminRoute>
            <AdminLayout>
              <EditProduct/>
            </AdminLayout>
          </AdminRoute>

        }/>
          <Route
        path="/unauthorized"
        element={
          <Unauthorized/>

        }/>
    </Routes>
  );
}
export default AppRoutes;
