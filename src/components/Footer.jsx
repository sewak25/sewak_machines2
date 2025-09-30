import React from 'react';
import { 
  MapPin, 
  Phone, 
  Mail, 
  Settings, 
  CheckCircle, 
  Users
} from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-slate-900 text-white py-10">
      <div className="max-w-6xl mx-auto px-6">

        {/* Company Info Full Width on Top */}
        <div className="mb-10 text-center">
          <h3 className="text-2xl font-bold text-blue-400 mb-3 tracking-wide">
            SEWAK MACHINE INDUSTRIES
          </h3>
          <p className="text-slate-300 text-sm mb-4 italic">
            Building a future, one part at a time
          </p>
          <a 
            href="https://www.sewakmachines.com" 
            target="_blank" 
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-blue-300 hover:text-blue-200 transition-colors duration-300 font-medium"
          >
            www.sewakmachines.com
          </a>
        </div>

        {/* Columns Below */}
        <div className="grid grid-cols-1 md:grid-cols-5 gap-10 mb-8">
          
          {/* Our Products */}
          <div>
            <h4 className="text-lg font-semibold text-blue-400 mb-4 border-b border-blue-500 pb-1">
              Our Products
            </h4>
            <nav className="flex flex-col space-y-3 text-sm">
              {['Nuts', 'Bolts', 'Couplers', 'Threaded Rods','U&L Bolts', 'Props', 'Ancillaries'].map((item) => (
                <a 
                  key={item}
                  href="#"
                  className="text-slate-300 hover:text-blue-400 transition-colors duration-300 hover:underline"
                >
                  {item}
                </a>
              ))}
              <a 
                href="#"
                className="text-blue-400 hover:text-blue-300 transition-colors duration-300 font-semibold hover:underline"
              >
                View More →
              </a>
            </nav>
          </div>

          {/* Technical Capabilities */}
          <div>
            <h4 className="text-lg font-semibold text-blue-400 mb-4 border-b border-blue-500 pb-1 flex items-center gap-2">
              <Settings className="w-5 h-5 text-blue-400" />
              Technical Capabilities
            </h4>
            <ul className="space-y-3 text-sm text-slate-300">
              {['CNC Machining', 'Surface Finishing', 'Heat Treatment', 'Hot & Cold Forging', 'Tool Room & R&D'].map((cap) => (
                <li 
                  key={cap}
                  className="relative pl-5 cursor-pointer hover:text-blue-400 transition-colors duration-300"
                >
                  <span className="absolute left-0 top-1.5 w-3 h-3 bg-blue-400 rounded-full animate-pulse"></span>
                  {cap}
                </li>
              ))}
            </ul>
          </div>

          {/* Quality Assurance */}
          <div>
            <h4 className="text-lg font-semibold text-blue-400 mb-4 border-b border-blue-500 pb-1 flex items-center gap-2">
              <CheckCircle className="w-5 h-5 text-blue-400" />
              Quality Assurance
            </h4>
            <p className="text-sm text-slate-300 leading-relaxed hover:text-blue-400 transition-colors duration-300 cursor-default">
              We ensure the highest standards in every product through rigorous quality checks and continuous improvement.
            </p>
          </div>

          {/* Contact Info */}
          <div>
           
           
           
           
            <h4 className="text-lg font-semibold text-blue-400 mb-4 border-b border-blue-500 pb-1 flex items-center gap-2">
              <MapPin className="w-5 h-5 text-blue-400" />
              Contact
            </h4>
            <div className="space-y-4 text-sm">
              <div className="flex items-center gap-3 text-slate-300">
                <MapPin className="w-5 h-5 text-blue-400 flex-shrink-0" />
                <span>D-94 Phase 5, Focal Point, Ludhiana, Punjab</span>
              </div>

              {/* Email */}
              <a 
                href="mail:info@sewakmachines.com"
                className="flex items-center gap-3 text-slate-300 hover:text-blue-300 transition-colors duration-300 group"
              >
                <Mail className="w-5 h-5 text-blue-400 group-hover:scale-110 transition-transform duration-300" />
                <span>info@sewakmachines.com</span>
              </a>

             
             
             
              {/* International Clients */}
              <div>
                <h5 className="text-blue-400 font-medium mb-2">International Clients</h5>
                <a 
                  href="tel:+0018583274596"
                  className="flex items-center gap-3 text-slate-300 hover:text-blue-300 transition-colors duration-300 group mb-2"
                >
                  <Phone className="w-5 h-5 text-blue-400 group-hover:scale-110 transition-transform duration-300" />
                  <span>+1-858-327-4596</span>
                </a>
              </div>

              {/* Domestic Clients */}
              <div>
                <h5 className="text-blue-400 font-medium mb-2">Domestic Clients</h5>
                <a 
                  href="tel:+918181000005"
                  className="flex items-center gap-3 text-slate-300 hover:text-blue-300 transition-colors duration-300 group mb-2"
                >
                  <Phone className="w-5 h-5 text-blue-400 group-hover:scale-110 transition-transform duration-300" />
                  <span>+91-81810-00005</span>
                </a>
                <a 
                  href="tel:+919814030678"
                  className="flex items-center gap-3 text-slate-300 hover:text-blue-300 transition-colors duration-300 group"
                >
                  <Phone className="w-5 h-5 text-blue-400 group-hover:scale-110 transition-transform duration-300" />
                  <span>+91-98140-30678</span>
                </a>
              </div>
            </div>
          </div>

          {/* About Us in Column */}
          <div>
            <h4 className="text-lg font-semibold text-blue-400 mb-4 flex items-center gap-2 border-b border-blue-500 pb-1">
              <Users className="w-6 h-6 text-blue-400" />
              About Us
            </h4>
            <ul className="space-y-3 text-sm text-slate-300">
              {[
                'Global Export', 
                '5+ Decades of Expertise', 
                'International Standards', 
                'Modern Infrastructure', 
                'Infrastructure Developers'
              ].map((item) => (
                <li 
                  key={item}
                  className="cursor-pointer hover:text-blue-400 hover:underline transition-colors duration-300"
                  tabIndex={0}
                  role="button"
                >
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-slate-700 pt-6 mt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-2 text-sm text-slate-400 select-none">
            <div>© 2025 Sewak Machine Industries. All rights reserved.</div>
            <div>Established 1967 | Manufacturing Excellence Since 57+ Years</div>
          </div>
        </div>
      </div>

      {/* Extra styles for slow spin animation */}
      <style>{`
        @keyframes spin-slow {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        .animate-spin-slow {
          animation: spin-slow 8s linear infinite;
        }
      `}</style>
    </footer>
  );
};

export default Footer;
