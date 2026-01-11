import React from "react";
import Home from "./Pages/Home";
import { Route, Routes } from "react-router-dom";
import Products from "./Pages/Products";
import ProductsDetails from "./Pages/ProductsDetails";

function App() {
  return (
    <div className="bg-black min-h-screen w-full relative text-white">
<Routes>
  <Route path="/" element={<Home />} />
  <Route path="/products" element={<Products />} />
  <Route path="/products/:id" element={<ProductsDetails />} />


</Routes>

    </div>
  );
}

export default App;
