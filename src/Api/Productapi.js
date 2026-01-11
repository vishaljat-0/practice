import axios from "axios";

 export let getdata = async () => {
    let { data } = await axios.get("https://fakestoreapi.com/products");
   return data
    
};

export let singledataa = async (id) => {
    let { data } = await axios.get(`https://fakestoreapi.com/products/${id}`);
   return data
    
};