import React from "react";
import { useAppContext } from "../context/AppContext";
import { Link } from "react-router-dom";

const Breadcrumb = ({ items, heading }) => {
  return (
    <div className="relative bg-gradient-to-br from-[#5a9bad] to-[#154A84] py-12 px-4 overflow-hidden">
      {/* Geometric shapes */}
      <div className="absolute top-0 right-0 w-32 h-full">
        <div className="absolute top-0 right-0 w-full h-1/3 bg-gradient-to-bl from-orange-400 to-orange-500 transform skew-y-12 origin-top-right"></div>
        <div className="absolute top-1/4 right-0 w-3/4 h-1/2 bg-gradient-to-bl from-[#2d6b7a] to-[#154A84] transform -skew-y-6"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 text-center">
        {/* Main heading (fixed as "Bolts") */}
        <h1 className="text-4xl font-bold text-white mb-4">
          {heading}
        </h1>

        {/* Breadcrumb navigation */}
        <nav className="flex justify-center items-center space-x-2 text-white">
          {items.map((item, index) => (
            <React.Fragment key={index}>
              {index > 0 && (
                <span className="text-orange-400 font-bold text-lg">»</span>
              )}
              {item.href ? (
                <Link
                  to={item.href}
                  className="hover:text-orange-200 text-lg transition-colors duration-200 font-medium"
                >
                  {item.label}
                </Link>
              ) : (
                <span className="text-lg font-medium text-gray-200">
                  {item.label}
                </span>
              )}
            </React.Fragment>
          ))}
        </nav>
      </div>
    </div>
  );
};

const Ancillaries = () => {
  const { ancillariescategory } = useAppContext();

  // Breadcrumb items
  const breadcrumbItems = [
    { label: "Home", href: "/" },
    { label: "Products", href: "" },
    { label: "Next", href: "/system" }
  ];

  return (
    <div>
      {/* Pass heading explicitly */}
      <Breadcrumb items={breadcrumbItems} heading="Ancillaries" />

      {/* Main Content */}
      <div className="p-10">
        <div className="flex flex-wrap justify-center gap-10">
          {ancillariescategory.map(({ name, image, type, product }, index) => (
            <div
              key={index}
              className="w-80 border border-gray-300 rounded-xl bg-white shadow-md hover:shadow-xl transition-all duration-300 hover:border-[#154A84]"
            >
              {/* Image */}
              <div className="flex justify-center items-center p-4 border-b border-gray-200">
                <img
                  src={image}
                  alt={name}
                  className="h-32 object-contain"
                />
              </div>

              {/* Details */}
              <div className="p-4">
                <h2 className="text-lg font-bold text-[#154A84] mb-3">{name}</h2>

                <div className="mt-3 space-y-2 text-gray-600">
                  <p className="text-sm font-medium text-gray-700">{type}</p>
                  <p className="text-sm text-gray-600">{product}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Ancillaries;
