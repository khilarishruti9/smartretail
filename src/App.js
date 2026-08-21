  import { BrowserRouter, Routes, Route } from "react-router-dom";
  import Welcome from "./pages/Welcome";
  import Login from "./pages/Login";
  import Register from "./pages/Register";

  import DashboardLayout from "./layout/DashboardLayout";
  import Dashboard from "./pages/Dashboard";
  import AddProduct from "./pages/AddProduct";
  import Product from "./pages/Product";
  import Orders from "./pages/Orders";
  import Inventory from "./pages/Inventory";
  import Reports from "./pages/Reports";
  import ViewProducts from "./pages/ViewProducts";
  import EditProduct from "./pages/EditProduct";
  import Logout from "./pages/Logout";


  function App() {
    return (
      <BrowserRouter>
        <Routes>
          {/* Public Routes */}
          <Route path="/" element={<Welcome />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />

          {/* Dashboard Layout */}
          <Route path="/dashboard" element={<DashboardLayout />}>
            <Route index element={<Dashboard />} />
            <Route path="addproduct" element={<AddProduct />} />
            <Route path="products" element={<Product />} />
            <Route path="orders" element={<Orders />} />
            <Route path="inventory" element={<Inventory />} />
            <Route path="reports" element={<Reports />} />
            <Route path="viewproducts" element={<ViewProducts />} />
            <Route path="editproduct/:id" element={<EditProduct />} />
            <Route path="logout" element={<Logout/>} />
          
          </Route>
        </Routes>
      </BrowserRouter>
    );
  }

  export default App;