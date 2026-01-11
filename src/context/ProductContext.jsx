import React, { createContext, useEffect, useState } from "react";
import axios from "axios";
import { getdata } from "../Api/Productapi";
export const productscontext = createContext();
function ProductContext({ children }) {
  const [Allproducts, setAllproducts] = useState([]);

  let callinsnt = async () => {
    let data = await getdata();
    setAllproducts(data);
    console.log(data);
  };

  useEffect(() => {
    callinsnt();
  }, []);
  return (
    <productscontext.Provider value={Allproducts}>
      {children}
    </productscontext.Provider>
  );
}

export default ProductContext;
