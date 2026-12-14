import React, { useEffect } from "react";
import Topbar from "./components/topbar/Topbar";
import Sidebar from "./components/sidebar/Sidebar";
import Home from "./pages/home/Home";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  useNavigate,
} from "react-router-dom";
import "./app.css";
import UserList from "./pages/userList/UserList";
import User from "./pages/user/User";
import NewUser from "./pages/newUser/NewUser";
import ProductList from "./pages/productList/ProductList";
import Product from "./pages/product/Product";
import NewProduct from "./pages/newProduct/NewProduct";
import Categories from "./pages/categories/Categories";
import Stock from "./pages/stock/Stock";
import StockMovements from "./pages/stockMovement/StockMovement";
import PurchaseOrders from "./pages/purchaseOrders/PurchaseOrders";
import SalesOrders from "./pages/salesOrders/SalesOrders";
import Suppliers from "./pages/suppliers/Suppliers";
import Reports from "./pages/reports/Reports";
import Settings from "./pages/settings/Settings";
import Login from "./pages/auth/Login";
import Signup from "./pages/auth/Signup";
import ForgetPassword from "./pages/auth/ForgetPassword";
import Profile from "./pages/profile/Profile";

import { CssBaseline, ThemeProvider } from "@mui/material";
import { useMode } from "./theme/theme";
import { ColorModeContext } from "./theme/theme";


function RefreshRedirect() {
  const navigate = useNavigate();

  useEffect(() => {
    const isRefresh = sessionStorage.getItem("app-refresh");

    if (isRefresh === "yes") {
      sessionStorage.removeItem("app-refresh");
      navigate("/", { replace: true });
    }

    const handleBeforeUnload = () => {
      sessionStorage.setItem("app-refresh", "yes");
    };

    window.addEventListener("beforeunload", handleBeforeUnload);

    return () => {
      window.removeEventListener("beforeunload", handleBeforeUnload);
    };
  }, [navigate]);

  return null;
}

function App() {
  const [theme, colorMode] = useMode();
  return (
    <ColorModeContext.Provider value={colorMode}>
      <ThemeProvider theme={theme}>
        <CssBaseline />
        <Router>
          <RefreshRedirect />
          <Topbar />
          <div className="container">
            <Sidebar />
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/login" element={<Login />} />
              <Route path="/signup" element={<Signup />} />
              <Route path="/forget-password" element={<ForgetPassword />} />
              <Route path="/profile" element={<Profile />} />
              <Route path="/users" element={<UserList />} />
              <Route path="/user/:userId" element={<User />} />
              <Route path="/newUser" element={<NewUser />} />
              <Route path="/products" element={<ProductList />} />
              <Route path="/product/:productId" element={<Product />} />
              <Route path="/newproduct" element={<NewProduct />} />
              <Route path="/categories" element={<Categories />} />
              <Route path="/stock" element={<Stock />} />
              <Route path="/stockMovement" element={<StockMovements />} />
              <Route path="/purchaseOrders" element={<PurchaseOrders />} />
              <Route path="/salesOrders" element={<SalesOrders />} />
              <Route path="/suppliers" element={<Suppliers />} />
              <Route path="/reports" element={<Reports />} />
              <Route path="/settings" element={<Settings />} />
            </Routes>
          </div>
        </Router>
      </ThemeProvider>
    </ColorModeContext.Provider>
  );
}

export default App;
