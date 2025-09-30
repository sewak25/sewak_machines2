import React, { useState, useEffect } from "react";
import {
  Factory,
  Globe2,
  Award,
  BadgeCheck,
  Cog,
  Search,
  Truck,
  Building2,
  Landmark,
  Warehouse,
  CheckCircle,
  Medal,
} from "lucide-react";

const Hero3Component = () => {
  const [animateCards, setAnimateCards] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setAnimateCards(true), 200);
    return () => clearTimeout(timer);
  }, []);

  const aboutData = [ 
    {
      icon: <Factory className="w-8 h-8" />,
      title: "Founded in 1967",
      description:
        "Over five decades of manufacturing excellence in fasteners, scaffolding systems, and forged components.",
    },
    {
      icon: <Globe2 className="w-8 h-8" />,
      title: "Global Exporter",
      description:
        "Established manufacturer serving international markets with world-class industrial solutions.",
    },
  ];

  const whyChooseData = [
    {
      icon: <Award className="w-8 h-8" />,
      title: "5+ Decades of Expertise",
      description: "Unmatched experience in manufacturing and quality assurance",
    },
    {
      icon: <BadgeCheck className="w-8 h-8" />,
      title: "International Standards",
      description: "Products conform to DIN/ASTM/EN specifications",
    },
    {
      icon: <Cog className="w-8 h-8" />,
      title: "Modern Infrastructure",
      description: "State-of-the-art manufacturing facilities and equipment",
    },
    {
      icon: <Search className="w-8 h-8" />,
      title: "Quality Assurance",
      description: "Dedicated QA/Inspection processes ensure consistent quality",
    },
    {
      icon: <Truck className="w-8 h-8" />,
      title: "Global Presence",
      description: "Established export network spanning multiple continents",
    },
  ];

  const clientTypes = [
    {
      icon: <Building2 className="w-8 h-8" />,
      title: "Construction Companies",
      description: "Leading construction firms worldwide",
    },
    {
      icon: <Landmark className="w-8 h-8" />,
      title: "Infrastructure Developers",
      description: "Major infrastructure and development projects",
    },
    {
      icon: <Warehouse className="w-8 h-8" />,
      title: "Industrial Distributors",
      description: "Professional distribution networks",
    },
    {
      icon: <Globe2 className="w-8 h-8" />,
      title: "Government Contractors",
      description: "Public sector and government projects",
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Header */}
      <div className="bg-gradient-to-br from-blue-900 via-blue-800 to-blue-600 text-gray-300 py-16 sm:py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto text-center transition-opacity duration-700">
          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-4 sm:mb-6">
            Sewak Machine Industries
          </h1>
          <p className="text-lg sm:text-xl md:text-2xl mb-6 sm:mb-8 opacity-90 max-w-3xl mx-auto">
            Manufacturing Excellence Since 1967
          </p>
          <div className="flex flex-wrap justify-center gap-4 sm:gap-8 text-base sm:text-lg">
            <span className="flex items-center">
              <Cog className="w-5 h-5 mr-2 text-blue-300" /> Fasteners
            </span>
            <span className="flex items-center">
              <Building2 className="w-5 h-5 mr-2 text-blue-300" /> Scaffolding
            </span>
            <span className="flex items-center">
              <Factory className="w-5 h-5 mr-2 text-blue-300" /> Forged Components
            </span>
          </div>
        </div>
      </div>

      {/* About Us Section */}
      <div className="py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-6">
              About Us
            </h2>
            <p className="text-xl text-gray-600 max-w-4xl mx-auto leading-relaxed">
              Founded in 1967, Sewak Machine Industries has established itself
              as a trusted manufacturer and global exporter of fasteners,
              scaffolding systems, and forged components.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {aboutData.map((item, index) => (
              <div
                key={index}
                className={`bg-white rounded-xl p-8 shadow-lg transform transition duration-500 ${
                  animateCards ? "scale-100 opacity-100" : "scale-95 opacity-0"
                }`}
                style={{ transitionDelay: `${index * 150}ms` }}
              >
                <div className="flex items-start space-x-6">
                  <div className="bg-blue-600 text-white p-4 rounded-lg">
                    {item.icon}
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold text-gray-800 mb-3">
                      {item.title}
                    </h3>
                    <p className="text-gray-600 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Mission & Values */}
      <div className="bg-gray-100 py-20 px-6">
        <div className="max-w-7xl mx-auto text-center">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-8">
            Mission & Values
          </h2>
          <div className="bg-white rounded-2xl p-12 shadow-xl max-w-5xl mx-auto">
            <div className="bg-blue-600 text-white p-6 rounded-lg mb-8 inline-block">
              <TargetIcon className="w-5 h-5" />
            </div>
            <p className="text-2xl text-gray-700 leading-relaxed font-medium">
              Our mission is to deliver world-class fasteners and scaffolding solutions that not only meet international standards but also set benchmarks for quality, safety, and reliability. We value innovation, integrity, and customer trust, ensuring every product exceeds expectations. Through continuous improvement and sustainable practices, we aim to build lasting partnerships and contribute to stronger, safer infrastructure worldwide.
            </p>
          </div>
        </div>
      </div>

      {/* Why Choose Us */}
      <div className="py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-6">
              Why Choose Us
            </h2>
            <p className="text-xl text-gray-600">
              Discover what sets us apart in the industry
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {whyChooseData.map((item, index) => (
              <div
                key={index}
                className={`bg-white rounded-xl p-6 shadow-lg border-l-4 border-blue-600 transform transition duration-500 ${
                  animateCards ? "scale-100 opacity-100" : "scale-95 opacity-0"
                }`}
                style={{ transitionDelay: `${index * 120}ms` }}
              >
                <div className="text-center">
                  <div className="bg-blue-100 text-blue-600 p-4 rounded-full inline-block mb-4">
                    {item.icon}
                  </div>
                  <h3 className="text-xl font-bold text-gray-800 mb-3">
                    {item.title}
                  </h3>
                  <p className="text-gray-600 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Key Clients */}
      <div className="bg-gray-800 text-white py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">Key Clients</h2>
            <p className="text-xl opacity-90 max-w-4xl mx-auto leading-relaxed">
              Trusted by leading construction companies, infrastructure
              developers, industrial distributors, and government contractors
              worldwide.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {clientTypes.map((client, index) => (
              <div
                key={index}
                className={`bg-gray-700 rounded-xl p-6 text-center transform transition duration-500 ${
                  animateCards ? "scale-100 opacity-100" : "scale-95 opacity-0"
                }`}
                style={{ transitionDelay: `${index * 100}ms` }}
              >
                <div className="bg-blue-600 text-white p-4 rounded-full inline-block mb-4">
                  {client.icon}
                </div>
                <h3 className="text-xl font-bold mb-3">{client.title}</h3>
                <p className="text-gray-300 text-sm leading-relaxed">
                  {client.description}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-16 text-center">
            <div className="bg-gray-700 rounded-2xl p-8 max-w-4xl mx-auto">
              <h3 className="text-2xl font-bold mb-4">Global Reach</h3>
              <p className="text-lg opacity-90 leading-relaxed">
                Our commitment to quality and reliability has earned us
                partnerships with industry leaders across multiple sectors,
                making us a preferred choice for critical applications
                worldwide.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
    </div>
  );
};

// Custom target icon (since lucide-react has no Target by default)
const TargetIcon = (props) => (
  <svg
    {...props}
    xmlns="http://www.w3.org/2000/svg"
    fill="none"
    viewBox="0 0 24 24"
    stroke="currentColor"
  >
    <circle cx="12" cy="12" r="9" strokeWidth="2" />
    <circle cx="12" cy="12" r="5" strokeWidth="2" />
    <circle cx="12" cy="12" r="1.5" fill="currentColor" />
  </svg>
);

export default Hero3Component;
