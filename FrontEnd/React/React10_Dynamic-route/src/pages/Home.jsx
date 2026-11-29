import React, { useContext, useEffect } from "react";
import axios from "axios";
import { MyStore } from "../context/MyContext";
import ProductsCard from "../components/ProductsCard";

const Home = () => {
  let { setProductsData, productsData } = useContext(MyStore);

  let getProductsData = async () => {
    try {
      let res = await axios.get("https://fakestoreapi.com/products");
      setProductsData(res.data);
    } catch (error) {
      console.log("error in Api", error);
    }
  };
  useEffect(() => {
    getProductsData();
  }, []);
  return (
    <div className="p-2 mx-auto grid max-w-7xl grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
      {
        productsData.map((elem) => {
          return <ProductsCard key={elem.id} product={elem}/>
        })
      }
    </div>
  );
};

export default Home;
