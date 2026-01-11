import React, { useContext, useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { singledataa } from "../Api/Productapi";

function ProductsDetails() {
  const [single, setsingle] = useState(null);

  const param = useParams();
  const naviag = useNavigate();

  let gotsingledata = async () => {
    let onedata = await singledataa(param.id);
    setsingle(onedata);
  };
  useEffect(() => {
    gotsingledata();
  }, [param.id]);

  console.log(single);

  if (!single) {
    return (
      <div className="h-screen flex items-center justify-center text-white">
        Loading products...
      </div>
    );
  }

  return (
    <div className="bg-purple-200 h-screen">
      <button
        onClick={() => naviag(-1)}
        className="bg-red-400 px-2 py-1 m-5 active:scale-95"
      >
        Previuos{" "}
      </button>
      <div className="item text-black  flex  flex-col items-center  ">
        <img className="h-100 " src={single.image} alt="" />
        <h1 className="text-3xl">{single.title}</h1>
        <h2 className="text-2xl"> price is : {single.price}</h2>
        <button className="bg-green-300 px-2 py-1 rounded  ">Buy</button>
      </div>
    </div>
  );
}

export default ProductsDetails;
