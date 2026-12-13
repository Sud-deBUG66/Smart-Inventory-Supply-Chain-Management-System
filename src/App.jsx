import React from "react";
import Topbar from "./components/topbar/Topbar";
import Sidebar from "./components/sidebar/Sidebar";
import Home from "./pages/home/Home";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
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

import { CssBaseline, ThemeProvider } from "@mui/material";
import { useMode } from "./theme";
import { ColorModeContext } from "./theme";

function App() {
  const [theme, colorMode] = useMode();
  return (
    <ColorModeContext.Provider value={colorMode}>
      <ThemeProvider theme={theme}>
        <CssBaseline />
        <Router>
          <Topbar />
          <div className="container">
            <Sidebar />
            <Routes>
              <Route path="/" element={<Home />} />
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
