import React, { useState } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { AppProvider } from "./Context/Context";
import { ToastContainer } from "react-toastify";

import Navbar from "./components/Navbar";
import LandingPage from "./components/LandingPage";
import Home from "./components/Home";
import Product from "./components/Product";
import Cart from "./components/Cart";
import AddProduct from "./components/AddProduct";
import UpdateProduct from "./components/UpdateProduct";
import Order from "./components/Order";
import SearchResults from "./components/SearchResults";

function App() {
  const [selectedCategory, setSelectedCategory] = useState("");

  const handleCategorySelect = (category) => {
    setSelectedCategory(category);
  };

  return (
    <AppProvider>
      <BrowserRouter>
        <ToastContainer
          position="top-right"
          autoClose={2500}
          hideProgressBar={false}
          newestOnTop
          closeOnClick
          pauseOnHover
          theme="light"
        />
        <Routes>
          {/* Landing page — no navbar */}
          <Route path="/" element={<LandingPage />} />

          {/* Shop pages — with navbar */}
          <Route
            path="/*"
            element={
              <>
                <Navbar onSelectCategory={handleCategorySelect} />
                <div className="page-wrapper">
                  <Routes>
                    <Route
                      path="/shop"
                      element={<Home selectedCategory={selectedCategory} />}
                    />
                    <Route path="/product/:id" element={<Product />} />
                    <Route path="/cart" element={<Cart />} />
                    <Route path="/add_product" element={<AddProduct />} />
                    <Route path="/product/update/:id" element={<UpdateProduct />} />
                    <Route path="/orders" element={<Order />} />
                    <Route path="/search-results" element={<SearchResults />} />
                  </Routes>
                </div>
              </>
            }
          />
        </Routes>
      </BrowserRouter>
    </AppProvider>
  );
}

export default App;
