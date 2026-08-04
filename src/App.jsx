import React from "react";
import Api from "./Component/Api";
import Card from "./Component/Card";
import { useSelector } from "react-redux";



const App = () => {
  const data = useSelector((state) => state.counter?.value ?? []);

  return (
    <>
      <Api />
      <div className="container mx-auto flex flex-wrap justify-between gap-5">
        {data.length ? (
          data.map((item) => (
            <Card
              key={item.id}
              imgSrc={item.thumbnail}
              title={item.title}
              rating={item.rating}
              price={item.price}
            />
          ))
        ) : (
          <p>Loading products...</p>
        )}
      </div>
    </>
  );
};

export default App;
