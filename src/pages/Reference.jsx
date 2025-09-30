import React, { useEffect, useState } from "react";
import { useAppContext } from "../context/AppContext";
import { Link } from "react-router-dom";

const Breadcrumb = ({ items, heading }) => {
  // State to trigger animation on mount
  const [animate, setAnimate] = useState(false);

  useEffect(() => {
    setAnimate(true);
  }, []);

  return (
    <div className="relative bg-blue-900 py-12 px-4 overflow-hidden">
      {/* Geometric shapes */}
       <div className="absolute top-0 right-0 w-32 h-full">
        <div className="absolute top-0 right-0 w-full h-1/3 bg-blue-900 transform skew-y-12 origin-top-right"></div>
        <div className="absolute top-1/4 right-0 w-3/4 h-1/2 bg-blue-900 transform -skew-y-6"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 text-center">
        {/* Main heading with subtle pulse animation */}
        <h1 className="text-4xl font-bold text-white mb-4 animate-pulse-slow">
          {heading}
        </h1>

        {/* Breadcrumb navigation */}
        <nav className="flex justify-center items-center space-x-2 text-white">
          {items.map((item, index) => (
            <React.Fragment key={index}>
              {index > 0 && (
                <span
                  className={`text-orange-400 font-bold text-lg transition-opacity duration-500 ${
                    animate ? "opacity-100" : "opacity-0"
                  }`}
                  style={{ transitionDelay: `${index * 150}ms` }}
                >
                  »
                </span>
              )}
              {item.href ? (
                <Link
                  to={item.href}
                  className={`hover:text-orange-200 text-lg transition-colors duration-200 font-medium transition-opacity duration-500 ${
                    animate ? "opacity-100 translate-x-0" : "opacity-0 translate-x-4"
                  }`}
                  style={{ transitionDelay: `${index * 150}ms` }}
                >
                  {item.label}
                </Link>
              ) : (
                <span
                  className={`text-lg font-medium text-gray-200 transition-opacity duration-500 ${
                    animate ? "opacity-100 translate-x-0" : "opacity-0 translate-x-4"
                  }`}
                  style={{ transitionDelay: `${index * 150}ms` }}
                >
                  {item.label}
                </span>
              )}
            </React.Fragment>
          ))}
        </nav>
      </div>

      {/* Custom animation styles */}
      <style>{`
        @keyframes pulse-slow {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.7; }
        }
        .animate-pulse-slow {
          animation: pulse-slow 3s ease-in-out infinite;
        }
      `}</style>
    </div>
  );
};

const Reference = () => {
  const { referencecategory } = useAppContext();

  // Breadcrumb items (example)
  const breadcrumbItems = [
    { label: "Home", href: "/" },
    { label: "References" },
  ];

  return (
    <div>
      {/* Pass heading explicitly */}
      <Breadcrumb items={breadcrumbItems} heading="References" />

      {/* Main Content */}
      <div className="p-10">
        <div className="flex flex-wrap justify-center gap-10">
          {referencecategory.map(({ name, image, type, product }, index) => (
            <div
              key={index}
              className="w-80 border border-gray-300 rounded-xl bg-white shadow-md 
                hover:shadow-xl transition-all duration-300 hover:border-[#154A84]
                transform transition-transform duration-300
                hover:-translate-y-2 hover:scale-105
                opacity-0 animate-fadeInUp"
              style={{ animationDelay: `${index * 150}ms`, animationFillMode: "forwards" }}
            >
              {/* Image with zoom on hover */}
              <div className="flex justify-center items-center p-4 border-b border-gray-200 overflow-hidden rounded-t-xl">
                <img
                  src={image}
                  alt={name}
                  className="h-32 object-contain transition-transform duration-500 ease-in-out transform hover:scale-110"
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

      {/* Custom animation styles */}
      <style>{`
        @keyframes fadeInUp {
          0% {
            opacity: 0;
            transform: translateY(20px);
          }
          100% {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .animate-fadeInUp {
          animation-name: fadeInUp;
          animation-duration: 0.5s;
          animation-timing-function: ease-out;
          animation-fill-mode: forwards;
        }
      `}</style>
    </div>
  );
};

export default Reference;
