import React from "react";
import { Link } from "react-router-dom";
import logo  from "../../public/logo4.jpg"
const Hero = () => {
  return (
    <>
      <style>{`
        @keyframes fadeSlideUp {
          0% {
            opacity: 0;
            transform: translateY(20px);
          }
          100% {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .animate-fadeSlideUp {
          animation: fadeSlideUp 0.8s ease forwards;
        }
      `}</style>

      <div className="relative h-[800px]  flex items-center justify-center overflow-hidden">
        {/* Background Image */}
      
<div
  className="absolute inset-0 bg-cover bg-center bg-no-repeat "
  style={{
    backgroundImage: `url(${logo})`, // ✅ use local image here
  }}
>
  <div className="absolute inset-0 bg-opacity-60"></div>
</div>

        {/* Content */}
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <div className="text-center mb-8">
            <h1
              className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-4 leading-tight tracking-tight animate-fadeSlideUp"
              style={{
                color: "#f5f1e9",
                animationDelay: "0.2s",
                textShadow: "2px 2px 4px rgba(0, 0, 0, 0.5)",
              }}
            >
              Building Great and Quality Products
            </h1>
            <p
              className="text-xl sm:text-2xl mb-8 max-w-3xl mx-auto leading-relaxed animate-fadeSlideUp"
              style={{
                color: "#d6cfc4",
                animationDelay: "0.4s",
                textShadow: "2px 2px 4px rgba(0, 0, 0, 0.5)",
              }}
            >
              Search through thousands of quality automotive parts and accessories for any make and model
            </p>
          </div>

          {/* Search Parts Link */}
          <div className="text-center">
            <Link
              to="/bolt"
              className="inline-block px-8 py-3 rounded-lg font-semibold text-lg shadow-lg transition-all duration-200 bg-blue-600 hover:bg-blue-700 focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transform hover:scale-105 active:scale-95 text-white animate-fadeSlideUp"
              style={{ animationDelay: "0.6s" }}
            >
              View Products
            </Link>
          </div>

          {/* Extra Info */}
          {/* Extra Info */}
<div className="text-center mt-12">
  <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-3xl mx-auto">
    <div className="text-center">
      <div className="text-3xl font-bold mb-2" style={{ color: "#f5f1e9" }}>
        24hr
      </div>
      <p className="text-sm" style={{ color: "#d6cfc4" }}>
        Fast Shipping
      </p>
    </div>
    <div className="text-center">
      <div className="text-3xl font-bold mb-2" style={{ color: "#f5f1e9" }}>
        100%
      </div>
      <p className="text-sm" style={{ color: "#d6cfc4" }}>
        Quality Guaranteed
      </p>
    </div>
  </div>
</div>





        </div>

        {/* Gradient Bottom */}
        <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-black to-transparent opacity-60"></div>
      </div>
    </>
  );
};

export default Hero;