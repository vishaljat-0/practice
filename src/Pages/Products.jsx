import React, { useContext } from "react";
import { productscontext } from "../context/ProductContext";
import { Link, useNavigate, useParams } from "react-router-dom";

function Products() {
  const naviag = useNavigate();

  let data = useContext(productscontext);
  console.log(data);
  let render = ''
  if(!data.length){

    return(

        render = <div className="h-screen flex items-center justify-center text-white">
        Loading products...
      </div>
    )
  }

  return (
    <div className="h-full min-h-screen   w-full ">
      <button
        onClick={() => naviag(-1)}
        className="bg-red-400 px-2 py-1 m-5 active:scale-95"
      >
        Previuos{" "}
      </button>
      <div className="flex flex-wrap">
        {data.map((items, idx) => {
          return (  
            <Link
              key={idx}
              to={`/products/${items.id}`}
              className="allprducts bg-blue-300 flex flex-col items-center justify-center  gap-2 border h-60 w-55 p-8 m-4 "
            >
              <img className="h-30" src={items.image} alt="" />
              <h2 className="text-black font-bold">{items.title}</h2>
            </Link>
          );
        })}
      </div>
    </div>
  );
}

export default Products;
