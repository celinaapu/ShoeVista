import axios from "axios";
import React, { useEffect, useState } from "react";
import HorSlider from "./HorSlider";

const ShopBy = ({ filter, title }) => {
  const [products, setProducts] = useState([]);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (filter === "bestSellers") {
      setProducts([
        {
          img: "/GenInfo/adidas.jpg",
          brand: "Adidas",
          to: "/search/adidas",
          title: "Adidas",
          sellPrice: 2999,
          mrp: 10999,
          discount: 38,
          category: "men",
          rating: 4.5,
        },
        {
          img: "/GenInfo/nike.png",
          brand: "Nike",
          to: "/search/nike",
          title: "Nike",
          sellPrice: 4999,
          mrp: 12999,
          discount: 61,
          category: "women",
          rating: 4.7,
        },
        {
          img: "/GenInfo/skechers.jpg",
          brand: "Skechers",
          to: "/search/skechers",
          title: "Skechers",
          sellPrice: 4999,
          mrp: 12999,
          discount: 61,
          category: "women",
          rating: 4.7,
        },
        {
          img: "/GenInfo/puma.jpg",
          brand: "Puma",
          to: "/search/puma",
          title: "Puma",
          sellPrice: 3999,
          mrp: 9999,
          discount: 60,
          category: "men",
          rating: 4.3,
        },
      ]);
      setLoading(false);
      setError(null);
    } else {
      setProducts([]);
      setLoading(false);
      setError(null);
    }
  }, [filter]);

  return (
    <>
      <div className="mt-10 mb-2 text-2xl">{title}</div>
      <div className="overflow-x-auto overflow-y-hidden md:max-w-full scroll-container mb-10 mx-auto relative scroll-container">
        {loading && <p>Loading...</p>}
        {error && <p>Error while fetching: {error.message}</p>}

        <div className="flex flex-nowrap space-x-4">
          {/* Ensure products is always an array */}
          {(Array.isArray(products) ? products : []).map((elem) => (
            <HorSlider
              product={elem}
              key={elem._id || elem.id} // fallback if _id is missing
              className="inline-block"
              home={true}
            />
          ))}
        </div>
      </div>
    </>
  );
};

export default ShopBy;
