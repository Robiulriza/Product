import React, { useEffect } from "react";
import { useDispatch } from "react-redux";
import { productReducer } from "../Store/CounterSlice";

const Api = () => {
  const dispatch = useDispatch();

  useEffect(() => {
    fetch("https://dummyjson.com/products/category/smartphones")
      .then((res) => res.json())
      .then((data) => dispatch(productReducer(data.products)))
      .catch((error) => console.error("API fetch failed:", error));
  }, [dispatch]);

  return null;
};

export default Api;
