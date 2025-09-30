import React from "react";
import { useAppContext } from "../context/AppContext";

const Products = () => {
  const { scaffoldingCouplers } = useAppContext();

  return (
    <div className="p-6">
      <h1 className="mb-6 text-2xl font-semibold text-gray-800 text-center ">
        Scaffolding Couplers
      </h1>
      <div className="flex flex-wrap justify-center gap-10">
        {scaffoldingCouplers.map(({ name, image }, index) => (
          <div
            key={index}
            className="w-55 rounded-xl border border-gray-200 bg-white p-4 text-center shadow-md"
          >
            <div className="overflow-hidden rounded-lg">
              <img
                src={image}
                alt={name}
                className="mb-3 h-40 w-full rounded-lg object-cover transition-transform duration-300 hover:scale-120"
              />
            </div>
            <p className="text-base font-medium text-gray-700">{name}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Products;
