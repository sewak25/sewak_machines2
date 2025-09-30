import React from 'react';
import { Link } from "react-router-dom";
import { ArrowRight, Factory, Globe, Award, Users } from 'lucide-react';
import '../../src/index2.css';
import n1 from "../../src/assets/nuts/n1.jpg";
import b1 from "../../src/assets/bolts/ab2.jpg";
import w1 from "../../src/assets/washer/w6.jpg";
import r5 from "../../src/assets/rod/r5.jpg";
import t5 from "../../src/assets/trailer/t5.jpg";
import u1 from "../../src/assets/ubolt/3u.jpg";

const Home = () => {
  const products = [
    {
      name: "Nuts",
      description: "High-quality industrial nuts in various sizes and specifications",
      image: n1,
      link: "/nut",
    },
    {
      name: "Bolts",
      description: "Precision-manufactured bolts for industrial applications",
      image: b1,
      link: "/bolt",
    },
    {
      name: "Washers",
      description: "Durable washers designed for optimal performance",
      image: w1,
      link: "/washer",
    },
    {
      name: "Threaded Rods",
      description: "Precisely threaded rods for construction and manufacturing",
      image: r5,
      link: "/rod",
    },
    {
      name: "Precision Forged Parts",
      description: "Custom forged components with exceptional precision",
      image: t5,
      link: "/pole",
    },
    {
      name: "U & L Bolts",
      description: "Precision-manufactured U&L bolts for industrial applications",
      image: u1,
      link: "/ubolt",
    },
  ];

  return (
    <div className="min-h-screen bg-white ">
      {/* Hero Section */}
      <section id="home" className="bg-gradient-to-br from-gray-50 to-blue-50 py-20">
        <div className="container mx-auto px-6 text-center">
          <div className="animate-fade-in-up">
            <h1 className="text-5xl md:text-6xl font-bold text-gray-800 mb-6">
              Building a future,
              <span className="text-blue-600 block">one part at a time</span>
            </h1>
            <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto leading-relaxed">
              Established in 1967, we are a leading manufacturer and exporter of industrial fasteners, 
              scaffolding systems, and precision forged components, serving clients worldwide with excellence.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
  <Link
    to="/bolt"
    className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-lg font-semibold transition-all duration-300 transform hover:scale-105 shadow-lg text-center"
  >
    View Our Products
  </Link>

  <Link
    to="/profile"
    className="border-2 border-blue-600 text-blue-600 hover:bg-blue-600 hover:text-white px-8 py-4 rounded-lg font-semibold transition-all duration-300 text-center"
  >
    Learn More
  </Link>
</div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="bg-blue-600 text-white py-16">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 text-center">
            <div className="animate-fade-in-up" style={{ animationDelay: '0.1s' }}>
              <div className="bg-blue-700 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                <Globe className="w-8 h-8" />
              </div>
              <h3 className="text-3xl font-bold mb-2">50+</h3>
              <p className="text-blue-200">Countries Served</p>
            </div>
            <div className="animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
              <div className="bg-blue-700 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                <Factory className="w-8 h-8" />
              </div>
              <h3 className="text-3xl font-bold mb-2">57+</h3>
              <p className="text-blue-200">Years Experience</p>
            </div>
            <div className="animate-fade-in-up" style={{ animationDelay: '0.3s' }}>
              <div className="bg-blue-700 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                <Award className="w-8 h-8" />
              </div>
              <h3 className="text-3xl font-bold mb-2">DIN/ASTM</h3>
              <p className="text-blue-200">Standards Compliant</p>
            </div>
            <div className="animate-fade-in-up" style={{ animationDelay: '0.4s' }}>
              <div className="bg-blue-700 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                <Users className="w-8 h-8" />
              </div>
              <h3 className="text-3xl font-bold mb-2">1000+</h3>
              <p className="text-blue-200">Satisfied Clients</p>
            </div>
          </div>
        </div>
      </section>

      {/* Message Section */}
      <section id="about" className="py-20 bg-gray-50">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-4xl font-bold text-center text-gray-800 mb-12">To Our Customers</h2>
            <div className="bg-white rounded-xl shadow-lg p-8 md:p-12">
              <p className="text-gray-700 leading-relaxed text-lg mb-6">
                We would like to express our sincere thanks to all our valued clients and partners for their continued 
                trust in Sewak Machine Industries. It gives us great pride and pleasure to present our latest Product 
                Catalogue, showcasing the wide range of industrial fasteners, scaffolding systems, and forged 
                components that we manufacture and supply worldwide.
              </p>
              <p className="text-gray-700 leading-relaxed text-lg mb-6">
                Established in 1967, Sewak Group has grown into a leading name in the manufacturing and export of 
                nuts, bolts, washers, threaded rods, scaffolding equipment, and precision forged parts. With fully 
                automated machinery, advanced quality control processes, and highly skilled engineers, we are 
                committed to maintaining the highest international standards.
              </p>
              <p className="text-gray-700 leading-relaxed text-lg mb-6">
                Our products comply with DIN, ASTM, and EN standards, enabling us to meet the requirements of 
                diverse international markets. Today, we proudly export to Europe, the USA, the Middle East, Africa, 
                and the Far East, continuously expanding our global reach.
              </p>
              <p className="text-gray-700 leading-relaxed text-lg mb-8">
                At Sewak Machine Industries, we believe in continuous innovation and upgradation of technology to 
                ensure unmatched quality and performance. Our commitment remains firmly towards delivering superior 
                products, timely execution of orders, and complete customer satisfaction.
              </p>
              <div className="border-t pt-6">
                <p className="text-gray-800 font-semibold text-lg">Gurbinder Singh, LLB</p>
                <p className="text-blue-600 font-medium">Managing Director</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Products Section */} 
      <section id="products" className="py-20 bg-white">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-800 mb-6">Our Products</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Discover our comprehensive range of industrial fasteners and components, 
              manufactured to the highest international standards.
            </p>
          </div>


          
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {products.map((product, index) => (
              <div 
                key={product.name}
                className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300 group animate-fade-in-up"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="h-48  bg-gradient-to-br from-gray-200 to-gray-300 overflow-hidden">
                  <img 
                    src={product.image} 
                    alt={product.name}
                    className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500"
                  />
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold text-gray-800 mb-3 group-hover:text-blue-600 transition-colors">
                    {product.name}
                  </h3>
                  <p className="text-gray-600 mb-6 leading-relaxed">
                    {product.description}
                  </p>
                  <a 
                    href={product.link} 
                    className="inline-flex items-center bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-semibold transition-all duration-300"
                  >
                    Explore More
                    <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                  </a>
                </div>
              </div>
            ))}
          </div>

          {/* View All Button */}
          <div className="text-center mt-12">
            <a 
              href="/bolt" 
              className="inline-block bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-lg font-semibold transition-all duration-300"
            >
              View All
            </a>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-gradient-to-r from-blue-600 to-blue-800 text-white py-20">
  <div className="container mx-auto px-6 text-center">
    <h2 className="text-4xl font-bold mb-6">Ready to Get Started?</h2>
    <p className="text-xl text-blue-200 mb-8 max-w-2xl mx-auto">
      Contact us today to discuss your industrial fastener and component needs. 
      Our team is ready to provide you with the highest quality products and exceptional service.
    </p>
    <div className="flex flex-col sm:flex-row gap-4 justify-center">
      <a
        href="/contactus"
        className="bg-white text-blue-600 hover:bg-gray-100 px-8 py-4 rounded-lg font-semibold transition-all duration-300 transform hover:scale-105 inline-block"
      >
        Get Quote
      </a>
      <a
        href="/contactus"
        className="border-2 border-white text-white hover:bg-white hover:text-blue-600 px-8 py-4 rounded-lg font-semibold transition-all duration-300 inline-block"
      >
        Contact Us
      </a>
    </div>
  </div>
</section>

    </div>
  );
};

export default Home;