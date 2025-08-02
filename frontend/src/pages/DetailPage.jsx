import React, { useEffect, useState } from "react";
import Layout from "../layout/Layout";
import { useNavigate, useParams } from "react-router-dom";
import axios from "axios";
import { useAppStore } from "../../store/appStore";
import { AiFillStar } from "react-icons/ai";

const DetailPage = () => {
  const navigate = useNavigate();
  const { addCart } = useAppStore();
  const [singleProduct, setSingleProduct] = useState(null);
  const { id } = useParams();

  const getSingleProduct = async () => {
    try {
      const { data } = await axios(
        `https://ecommerce-backend-new.vercel.app/api/products/${id}`
      );
      setSingleProduct(data);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    if (id) getSingleProduct();
  }, [id]);

  return (
    <Layout>
      <div className="w-full min-h-screen flex justify-center items-center bg-gray-50 px-4 py-8">
        <div className="bg-white w-full max-w-6xl rounded-2xl shadow-lg flex flex-col md:flex-row p-6 md:p-10 gap-10">
          {singleProduct ? (
            <>
              {/* Left: Product Image */}
              <div className="w-full md:w-1/2 flex justify-center items-center p-6 border rounded-xl">
                <img
                  src={singleProduct.image}
                  alt={singleProduct.title}
                  className="object-contain h-[300px] md:h-[450px] w-full"
                />
              </div>

              {/* Right: Product Info */}
              <div className="w-full md:w-1/2 flex flex-col gap-6">
                {/* Category */}
                <span className="text-sm font-medium text-blue-500 uppercase tracking-wider">
                  {singleProduct.category}
                </span>

                {/* Title */}
                <h1 className="text-2xl md:text-3xl font-bold text-gray-800 leading-tight">
                  {singleProduct.title}
                </h1>

                {/* Price & Rating */}
                <div className="flex items-center gap-4">
                  <p className="text-xl font-semibold text-gray-900">
                    ₹{" "}
                    <span className="text-red-500">
                      {Math.ceil(singleProduct.price * 81)}
                    </span>
                  </p>
                  <div className="flex items-center text-yellow-500 font-semibold">
                    <AiFillStar />
                    <span className="ml-1 text-gray-700">
                      {singleProduct.rating?.rate}
                    </span>
                  </div>
                </div>

                {/* Description */}
                <p className="text-gray-600 text-sm leading-relaxed">
                  {singleProduct.description}
                </p>

                {/* Quantity */}
                <p className="text-sm font-medium text-gray-700">
                  Available:{" "}
                  <span className="font-semibold">
                    {singleProduct.rating?.count} units
                  </span>
                </p>

                {/* Buttons */}
                <div className="flex flex-col sm:flex-row gap-4 mt-2">
                  <button className="bg-black text-white py-3 px-8 rounded-lg font-semibold hover:bg-gray-900 transition">
                    Buy Now
                  </button>
                  <button
                    onClick={() => addCart(singleProduct, navigate)}
                    className="bg-teal-600 text-white py-3 px-8 rounded-lg font-semibold hover:bg-teal-700 transition"
                  >
                    Add To Cart
                  </button>
                </div>
              </div>
            </>
          ) : (
            <div className="w-full text-center text-xl font-medium text-gray-500">
              No Product Found
            </div>
          )}
        </div>
      </div>
    </Layout>
  );
};

export default DetailPage;


