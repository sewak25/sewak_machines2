import React from 'react';
import { Wrench, Zap, ShieldCheck, Sparkles, ClipboardCheck, Lightbulb } from 'lucide-react';
import Hot from "../../public/hot.jpg"
import cnc from "../../public/cnc.jpg"

const capabilities = [
  {
    title: "CNC Machining",
    description: "High-precision turning, milling & drilling",
    icon: <Wrench className="w-8 h-8" />,
    image: cnc,
    features: ["Multi-axis machining", "Tight tolerances", "Complex geometries"]
  },
  {
    title: "Hot & Cold Forging",
    description: "Capacity for small to heavy-duty parts",
    icon: <Zap className="w-8 h-8" />,
    image: Hot,
    features: ["Material efficiency", "Superior strength", "Cost-effective production"]
  },
  {
    title: "Heat Treatment",
    description: "Hardness, durability, microstructure control",
    icon: <ShieldCheck className="w-8 h-8" />,
    image: "https://images.pexels.com/photos/236705/pexels-photo-236705.jpeg?auto=compress&cs=tinysrgb&w=800",
    features: ["Controlled atmosphere", "Precise temperature", "Consistent results"]
  },
  {
    title: "Surface Finishing",
    description: "Galvanizing, Zinc Plating, Black Oxide",
    icon: <Sparkles className="w-8 h-8" />,
    image: "https://images.pexels.com/photos/1108101/pexels-photo-1108101.jpeg?auto=compress&cs=tinysrgb&w=800",
    features: ["Corrosion protection", "Enhanced appearance", "Improved durability"]
  },
  {
    title: "Quality Assurance",
    description: "Tensile, hardness, dimensional inspection",
    icon: <ClipboardCheck className="w-8 h-8" />,
    image: "https://images.pexels.com/photos/356056/pexels-photo-356056.jpeg?auto=compress&cs=tinysrgb&w=800",
    features: ["Advanced testing", "Certification compliance", "Traceability systems"]
  },
  {
    title: "Tool Room & R&D",
    description: "Custom dies and product development",
    icon: <Lightbulb className="w-8 h-8" />,
    image: "https://images.pexels.com/photos/8867482/pexels-photo-8867482.jpeg?auto=compress&cs=tinysrgb&w=800",
    features: ["Custom tooling", "Prototype development", "Design optimization"]
  }
];

function CapabilityCardComponent({ capability, index }) {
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
            <div key={idx} className="flex items-center text-sm text-gray-500">
              <div className="w-1.5 h-1.5 bg-blue-500 rounded-full mr-3 group-hover:bg-blue-600 transition-colors duration-300" />
              {feature}
            </div>
          ))}
        </div>
        
        <div className="mt-4 pt-4 border-t border-gray-100">
          <button className="text-blue-600 font-medium hover:text-blue-700 transition-colors duration-300 flex items-center group/btn">
            Learn More
            <svg className="w-4 h-4 ml-1 transition-transform duration-300 group-hover/btn:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
}

function App() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50">
      {/* Hero Section */}
      <div className="relative py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <div className="inline-flex items-center px-4 py-2 bg-blue-100 text-blue-800 rounded-full text-sm font-medium mb-6">
              <Wrench className="w-4 h-4 mr-2" />
              Manufacturing Excellence
            </div>
            
            <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6">
              Technical
              <span className="bg-gradient-to-r from-blue-600 to-blue-800 bg-clip-text text-transparent"> Capabilities</span>
            </h1>
            
            <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              Advanced manufacturing solutions combining precision engineering, 
              cutting-edge technology, and rigorous quality control to deliver 
              exceptional results for your most demanding projects.
            </p>
          </div>
        </div>
      </div>

      {/* Capabilities Grid */}
      <div className="px-4 sm:px-6 lg:px-8 pb-20">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {capabilities.map((capability, index) => (
              <CapabilityCardComponent 
                key={capability.title} 
                capability={capability} 
                index={index}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Stats Section */}
      <div className="bg-blue-600 py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div className="text-white">
              <div className="text-3xl md:text-4xl font-bold mb-2">25+</div>
              <div className="text-blue-100">Years Experience</div>
            </div>
            <div className="text-white">
              <div className="text-3xl md:text-4xl font-bold mb-2">500+</div>
              <div className="text-blue-100">Projects Completed</div>
            </div>
            <div className="text-white">
              <div className="text-3xl md:text-4xl font-bold mb-2">99.8%</div>
              <div className="text-blue-100">Quality Rate</div>
            </div>
            <div className="text-white">
              <div className="text-3xl md:text-4xl font-bold mb-2">24/7</div>
              <div className="text-blue-100">Support</div>
            </div>
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
            Ready to Start Your Next Project?
          </h2>
          <p className="text-xl text-gray-600 mb-8">
            Let our technical expertise bring your vision to life with precision and quality.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="bg-blue-600 text-white px-8 py-4 rounded-xl font-semibold hover:bg-blue-700 transition-colors duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-1">
              Get Quote
            </button>
            <button className="bg-white text-blue-600 px-8 py-4 rounded-xl font-semibold border border-blue-600 hover:bg-blue-50 transition-colors duration-300">
              Contact Us
            </button>
          </div>
        </div>
      </div>
      
    </div>
  );
}

export default App;
