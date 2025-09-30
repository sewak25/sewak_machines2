import React from "react";
import {
  Globe,
  Package,
  ShieldCheck,
  Users,
  MapPin,
  Truck,
} from "lucide-react";

import global from "../assets/quality.jpg";

const exportCapabilities = [
  {
    title: "Global Export Highlights",
    description:
      "Consistent quality, on-time deliveries, and international standards compliance",
    icon: <Globe className="w-8 h-8" />,
    image:
      "https://images.pexels.com/photos/906494/pexels-photo-906494.jpeg?auto=compress&cs=tinysrgb&w=800",
    features: [
      "Five continents coverage",
      "International standards",
      "Reliable partnerships",
    ],
  },
  {
    title: "Logistics & Packaging",
    description: "Export-grade packaging, palletization, anti-corrosion protection",
    icon: <Package className="w-8 h-8" />,
    image:
      "https://images.pexels.com/photos/4481259/pexels-photo-4481259.jpeg?auto=compress&cs=tinysrgb&w=800",
    features: [
      "Export-grade packaging",
      "Documentation support",
      "COO & Form-A compliance",
    ],
  },
  {
    title: "Quality & Certifications",
    description: "Dimensional inspection, hardness testing, tensile test reports",
    icon: <ShieldCheck className="w-8 h-8" />,
    image:
      global,
    features: ["Batch traceability", "EN/ASTM compliance", "Consistent performance"],
  },
  {
    title: "Global Markets",
    description: "Serving distributors, EPC contractors, OEMs, and public works",
    icon: <Users className="w-8 h-8" />,
    image:
      "https://images.pexels.com/photos/3184465/pexels-photo-3184465.jpeg?auto=compress&cs=tinysrgb&w=800",
    features: ["Infrastructure projects", "Energy sector", "Transportation industry"],
  },
];

const regions = [
  {
    region: "Europe",
    focus: "Structural Solutions",
    products: "Structural fasteners, scaffolding props",
    icon: <MapPin className="w-6 h-6" />,
  },
  {
    region: "USA",
    focus: "Standard Hardware",
    products: "Nuts, bolts, threaded rods",
    icon: <MapPin className="w-6 h-6" />,
  },
  {
    region: "Middle East",
    focus: "Energy Infrastructure",
    products: "Oil & gas infrastructure fasteners",
    icon: <MapPin className="w-6 h-6" />,
  },
  {
    region: "Africa",
    focus: "Construction & Utilities",
    products: "Construction & utility pole hardware",
    icon: <MapPin className="w-6 h-6" />,
  },
  {
    region: "Far East",
    focus: "OEM Components",
    products: "OEM trailer suspension parts",
    icon: <MapPin className="w-6 h-6" />,
  },
];

function ExportCardComponent({ capability, index }) {
  return (
    <div
      className="group bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 overflow-hidden border border-gray-100"
      style={{ animationDelay: `${index * 150}ms` }}
    >
      <div className="relative overflow-hidden">
        <img
          src={capability.image}
          alt={capability.title}
          className="w-full h-48 object-cover transition-transform duration-700 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-blue-900/60 to-transparent group-hover:from-blue-800/70 transition-colors duration-500" />
        <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm rounded-full p-3 text-blue-600 group-hover:bg-blue-600 group-hover:text-white transition-all duration-300">
          {capability.icon}
        </div>
      </div>

      <div className="p-6">
        <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-blue-600 transition-colors duration-300">
          {capability.title}
        </h3>
        <p className="text-gray-600 mb-4 leading-relaxed">
          {capability.description}
        </p>

        <div className="space-y-2">
          {capability.features.map((feature, idx) => (
            <div
              key={idx}
              className="flex items-center text-sm text-gray-500"
            >
              <div className="w-1.5 h-1.5 bg-blue-500 rounded-full mr-3 group-hover:bg-blue-600 transition-colors duration-300" />
              {feature}
            </div>
          ))}
        </div>

        <div className="mt-4 pt-4 border-t border-gray-100">
          <button className="text-blue-600 font-medium hover:text-blue-700 transition-colors duration-300 flex items-center group/btn">
            Learn More
            <svg
              className="w-4 h-4 ml-1 transition-transform duration-300 group-hover/btn:translate-x-1"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M9 5l7 7-7 7"
              />
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
}

function RegionCard({ region, index }) {
  return (
    <div
      className="bg-white rounded-xl p-6 shadow-md hover:shadow-lg transition-all duration-300 border border-gray-100 group hover:border-blue-200"
      style={{ animationDelay: `${index * 100}ms` }}
    >
      <div className="flex items-start space-x-4">
        <div className="bg-blue-100 rounded-lg p-3 text-blue-600 group-hover:bg-blue-600 group-hover:text-white transition-all duration-300">
          {region.icon}
        </div>
        <div className="flex-1">
          <h4 className="text-lg font-bold text-gray-900 mb-1 group-hover:text-blue-600 transition-colors duration-300">
            {region.region}
          </h4>
          <p className="text-sm font-medium text-blue-600 mb-2">{region.focus}</p>
          <p className="text-gray-600 text-sm leading-relaxed">
            {region.products}
          </p>
        </div>
      </div>
    </div>
  );
}

export default function App() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50">
      {/* Hero Section */}
      <div className="relative py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <div className="inline-flex items-center px-4 py-2 bg-blue-100 text-blue-800 rounded-full text-sm font-medium mb-6">
              <Globe className="w-4 h-4 mr-2" />
              Worldwide Excellence
            </div>

            <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6">
              Global
              <span className="bg-gradient-to-r from-blue-600 to-blue-800 bg-clip-text text-transparent">
                {" "}
                Export
              </span>
            </h1>

            <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              Delivering precision-engineered solutions across five continents with
              unwavering quality standards, reliable logistics, and comprehensive
              compliance support for your international projects.
            </p>
          </div>
        </div>
      </div>

      {/* Export Capabilities Grid */}
      <div className="px-4 sm:px-6 lg:px-8 pb-16">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8">
            {exportCapabilities.map((capability, index) => (
              <ExportCardComponent
                key={capability.title}
                capability={capability}
                index={index}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Regional Markets Section */}
      <div className="bg-white py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Regional Markets
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Specialized solutions tailored to meet the unique requirements of each
              global market
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {regions.map((region, index) => (
              <RegionCard key={region.region} region={region} index={index} />
            ))}
          </div>
        </div>
      </div>

      {/* Stats Section */}
      <div className="bg-blue-600 py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div className="text-white">
              <div className="text-3xl md:text-4xl font-bold mb-2">5</div>
              <div className="text-blue-100">Continents</div>
            </div>
            <div className="text-white">
              <div className="text-3xl md:text-4xl font-bold mb-2">50+</div>
              <div className="text-blue-100">Countries</div>
            </div>
            <div className="text-white">
              <div className="text-3xl md:text-4xl font-bold mb-2">99.5%</div>
              <div className="text-blue-100">On-Time Delivery</div>
            </div>
            <div className="text-white">
              <div className="text-3xl md:text-4xl font-bold mb-2">100%</div>
              <div className="text-blue-100">Compliance Rate</div>
            </div>
          </div>
        </div>
      </div>

      {/* Documentation & Support Section */}
      <div className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="bg-gradient-to-r from-blue-50 to-slate-50 rounded-2xl p-8 md:p-12">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
              <div>
                <div className="inline-flex items-center px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm font-medium mb-4">
                  <Truck className="w-4 h-4 mr-2" />
                  Export Support
                </div>
                <h3 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">
                  Complete Documentation & Logistics Support
                </h3>
                <p className="text-gray-600 mb-6 leading-relaxed">
                  From export-grade packaging to comprehensive compliance documentation,
                  we handle every aspect of international shipping to ensure your
                  products arrive safely and meet all regulatory requirements.
                </p>
                <div className="space-y-3">
                  <div className="flex items-center text-gray-700">
                    <div className="w-2 h-2 bg-blue-500 rounded-full mr-3" />
                    Certificate of Origin (COO) & Form-A
                  </div>
                  <div className="flex items-center text-gray-700">
                    <div className="w-2 h-2 bg-blue-500 rounded-full mr-3" />
                    EN/ASTM Compliance Statements
                  </div>
                  <div className="flex items-center text-gray-700">
                    <div className="w-2 h-2 bg-blue-500 rounded-full mr-3" />
                    Anti-Corrosion Protection
                  </div>
                  <div className="flex items-center text-gray-700">
                    <div className="w-2 h-2 bg-blue-500 rounded-full mr-3" />
                    Professional Palletization
                  </div>
                </div>
              </div>
              <div className="relative">
                <img
                  src="https://images.pexels.com/photos/4481259/pexels-photo-4481259.jpeg?auto=compress&cs=tinysrgb&w=600"
                  alt="Export packaging and logistics"
                  className="rounded-xl shadow-lg w-full h-64 object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-blue-900/20 to-transparent rounded-xl" />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
            Ready to Expand Your Global Reach?
          </h2>
          <p className="text-xl text-gray-600 mb-8">
            Partner with us for reliable, compliant, and efficient export solutions
            worldwide.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="bg-blue-600 text-white px-8 py-4 rounded-xl font-semibold hover:bg-blue-700 transition-colors duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-1">
              Request Export Quote
            </button>
            <button className="bg-white text-blue-600 px-8 py-4 rounded-xl font-semibold border border-blue-600 hover:bg-blue-50 transition-colors duration-300">
              Download Catalog
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
