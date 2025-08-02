import React, { useEffect, useState } from "react";
import Layout from "../layout/Layout";
import axios from "axios";
import ProductCard from "../components/ProductCard";

const Hero = () => {
  const [products, setProducts] = useState([]);

  const getAllProducts = async () => {
    try {
      const { data } = await axios(
        "https://ecommerce-backend-new.vercel.app/api/products"
      );
      setProducts(data);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    getAllProducts();
  }, []);

  return (
    <Layout>
      <section className="w-full bg-gray-50 py-10 px-4">
        <div className="max-w-7xl mx-auto">
          {/* Header Section */}
          <div className="text-center mb-10">
            <h1 className="text-3xl sm:text-4xl font-extrabold text-gray-800 mb-2">
              Discover Our Latest Collection
            </h1>
            <p className="text-gray-600 text-sm sm:text-base">
              Browse through our best-selling products handpicked just for you!
            </p>
          </div>

          {/* Product Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6">
            {products?.map((item, id) => (
              <div
                key={id}
                className="transition-transform transform hover:-translate-y-1 duration-200"
              >
                <ProductCard item={item} />
              </div>
            ))}
          </div>

          {/* No Products Case (optional fallback) */}
          {products?.length === 0 && (
            <div className="text-center mt-10 text-gray-500">
              No products available right now.
            </div>
          )}
        </div>
      </section>
    </Layout>
  );
};

export default Hero;

