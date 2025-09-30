import React, { useState, useEffect, useRef } from "react";
import { FaBars, FaTimes } from "react-icons/fa";
import { Link } from "react-router-dom";
// import logo from "../assets/logo4.jpg";
import logo from "../../public/sewakup1.jpg";

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [mobileSubmenuOpen, setMobileSubmenuOpen] = useState({});
  const [productsOpen, setProductsOpen] = useState(false);
  const [blogOpen, setBlogOpen] = useState(false);
  const [activeCategory, setActiveCategory] = useState(null);
  const dropdownRef = useRef(null);
  const blogDropdownRef = useRef(null);

  const productCategories = [
    {
      name: "Fastners",
      subcategories: [
        { name: "Bolts", link: "/bolt" },
        { name: "Nuts", link: "/nut" },
        { name: "Washers", link: "/washer" },
        { name: "Threaded Rods", link: "/rod" },
        { name: "U and L Bolts", link: "/ubolt" },
        { name: "Pole Line Hardware", link: "/pole" },
        { name: "Trailer Suspension Parts", link: "/trailer" },
      ],
    },






    // {
    //   name: "Scaffolding and Formwork",
    //   subcategories: [
    //     { name: "Couplers", link: "/coupler" },
    //     { name: "Props", link: "/props" },
    //     { name: "Formwork Accessories", link: "/formwork" },
    //     { name: "Storage Solutions", link: "/storage" },
    //     { name: "Ancillaries", link: "/ancillaries" },
    //     { name: "System Tube", link: "/system" },
    //   ],
    // },








  ];

  const blogSubmenu = [
    { name: "Technical Capabilities", link: "/technical" },
    { name: "Global Export", link: "/global" },
  ];

  // Close dropdowns on outside click
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target) &&
        blogDropdownRef.current &&
        !blogDropdownRef.current.contains(event.target)
      ) {
        setProductsOpen(false);
        setActiveCategory(null);
        setBlogOpen(false);
      }
    };

    if (productsOpen || blogOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    } else {
      document.removeEventListener("mousedown", handleClickOutside);
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [productsOpen, blogOpen]);

  // Reset mobile submenu when resizing to desktop
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 768) {
        setMenuOpen(false);
        setMobileSubmenuOpen({});
      }
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const toggleMobileSubmenu = (index) => {
    setMobileSubmenuOpen((prev) => ({
      ...prev,
      [index]: !prev[index],
    }));
  };

  return (
    <header className="shadow-md ">
      <nav className="bg-white border-t border-gray-200 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-19">
            {/* Logo */}
            <div className="flex-shrink-0">
              <Link to="/">
                <img src={logo} alt="Sayara Logo" className="h-16 " />
              </Link>
            </div>

            {/* Hamburger menu button - mobile */}
            <div className="md:hidden">
              <button
                onClick={() => setMenuOpen((prev) => !prev)}
                aria-label="Toggle menu"
                className="text-gray-700 hover:text-[#154A84] focus:outline-none focus:ring-2 focus:ring-[#154A84]"
              >
                {menuOpen ? <FaTimes size={24} /> : <FaBars size={24} />}
              </button>
            </div>

            {/* Desktop menu */}
            <ul className="hidden md:flex items-center space-x-10 text-gray-700 font-medium">
              <li>
                <Link to="/" className="hover:text-[#154A84]  font-semibold">
                  Home
                </Link>
              </li>

              {/* Products dropdown */}
              <li className="relative" ref={dropdownRef}>
                <button
                  onClick={() => {
                    setProductsOpen((prev) => {
                      if (!prev) {
                        setActiveCategory(productCategories[0].name); // auto-select first category
                        setBlogOpen(false);
                      } else {
                        setActiveCategory(null); // reset when closing
                      }
                      return !prev;
                    });
                  }}
                  className="hover:text-[#154A84] font-semibold cursor-pointer flex items-center focus:outline-none"
                  aria-expanded={productsOpen}
                  aria-haspopup="true"
                >
                  Products
                  <svg
                    className="ml-1 w-3 h-3 text-[#154A84]"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    viewBox="0 0 24 24"
                    aria-hidden="true"
                    xmlns="http://www.w3.org/2000/svg"
                    style={{
                      transform: productsOpen ? "rotate(180deg)" : "rotate(0deg)",
                      transition: "transform 0.3s ease",
                    }}
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                  </svg>
                </button>

                {productsOpen && (
                  <div className="absolute left-0 mt-2 bg-white border border-gray-200 shadow-xl rounded-lg z-50 flex w-[480px]">
                    {/* Left side: main categories */}
                    <ul className="rounded-l-lg w-1/2 border-r border-gray-200">
                      {productCategories.map((category, idx) => (
                        <li
                          key={idx}
                          className={`px-4 py-3 cursor-pointer transition-colors duration-200 ${
                            activeCategory === category.name
                              ? "bg-[#e6f0fa] text-[#154A84] font-semibold"
                              : "hover:bg-[#f0f6fb] hover:text-[#154A84]"
                          }`}
                          onClick={() => setActiveCategory(category.name)}
                          onKeyDown={(e) => {
                            if (e.key === "Enter" || e.key === " ") {
                              setActiveCategory(category.name);
                            }
                          }}
                          tabIndex={0}
                          role="button"
                          aria-expanded={activeCategory === category.name}
                        >
                          {category.name}
                        </li>
                      ))}
                    </ul>

                    {/* Right side: subcategories */}
                    {activeCategory ? (
                      <ul className="w-1/2 p-4 overflow-y-auto max-h-72">
                        {productCategories
                          .find((cat) => cat.name === activeCategory)
                          ?.subcategories.map((subcat, subIdx) => (
                            <li key={subIdx} className="mb-3 last:mb-0">
                              <Link
                                to={subcat.link}
                                className="text-gray-700 hover:text-[#154A84] block border-b border-transparent hover:border-[#154A84] pb-1 transition"
                                onClick={() => {
                                  setProductsOpen(false);
                                  setActiveCategory(null);
                                }}
                              >
                                {subcat.name}
                              </Link>
                            </li>
                          ))}
                      </ul>
                    ) : (
                      <div className="w-1/2 p-4 flex items-center justify-center text-gray-400 italic select-none">
                        Select a category
                      </div>
                    )}
                  </div>
                )}
              </li>

              {/* Blog dropdown */}
              <li className="relative" ref={blogDropdownRef}>
                <button
                  onClick={() => {
                    setBlogOpen((prev) => {
                      if (!prev) {
                        setProductsOpen(false);
                        setActiveCategory(null);
                      }
                      return !prev;
                    });
                  }}
                  className="hover:text-[#154A84] font-semibold cursor-pointer flex items-center focus:outline-none"
                  aria-expanded={blogOpen}
                  aria-haspopup="true"
                >
                  Blog
                  <svg
                    className="ml-1 w-3 h-3 text-[#154A84]"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    viewBox="0 0 24 24"
                    aria-hidden="true"
                    xmlns="http://www.w3.org/2000/svg"
                    style={{
                      transform: blogOpen ? "rotate(180deg)" : "rotate(0deg)",
                      transition: "transform 0.3s ease",
                    }}
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                  </svg>
                </button>

                {blogOpen && (
                  <ul className="absolute left-0 mt-2 bg-white border border-gray-200 shadow-xl rounded-lg z-50 w-48 py-2">
                    {blogSubmenu.map((item, idx) => (
                      <li key={idx}>
                        <Link
                          to={item.link}
                          className="block px-4 py-2 text-gray-700 hover:bg-[#e6f0fa] hover:text-[#154A84] transition"
                          onClick={() => setBlogOpen(false)}
                        >
                          {item.name}
                        </Link>
                      </li>
                    ))}
                  </ul>
                )}
              </li>

              <li>
                <Link to="/profile" className="hover:text-[#154A84] font-semibold">
                  Profile
                </Link>
              </li>
              <li>
                <Link to="/contactus" className="hover:text-[#154A84] font-semibold">
                  Contact Us
                </Link>
              </li>
              <li>
                <Link to="/reference" className="hover:text-[#154A84] font-semibold">
                  References
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Mobile menu */}
        {menuOpen && (
          <div className="md:hidden border-t border-gray-200 bg-white">
            <ul className="flex flex-col space-y-1 py-4 px-6 text-gray-700 font-medium">
              <li>
                <Link
                  to="/"
                  className="block py-2 hover:text-[#154A84]"
                  onClick={() => setMenuOpen(false)}
                >
                  Home
                </Link>
              </li>

              {/* Products with nested mobile submenu */}
              <li>
                <button
                  onClick={() => toggleMobileSubmenu("products")}
                  className="w-full text-left py-2 hover:text-[#154A84] font-semibold flex justify-between items-center focus:outline-none"
                  aria-expanded={!!mobileSubmenuOpen["products"]}
                  aria-haspopup="true"
                >
                  Products
                  <span className="ml-2">{mobileSubmenuOpen["products"] ? "▲" : "▼"}</span>
                </button>

                {mobileSubmenuOpen["products"] && (
                  <ul className="mt-1 ml-4 border-l border-gray-300 pl-4">
                    {productCategories.map((category, idx) => (
                      <li key={idx} className="mb-1">
                        <button
                          onClick={() => toggleMobileSubmenu(idx)}
                          className="w-full text-left py-1 hover:text-[#154A84] font-semibold flex justify-between items-center focus:outline-none"
                          aria-expanded={!!mobileSubmenuOpen[idx]}
                        >
                          {category.name}
                          <span>{mobileSubmenuOpen[idx] ? "▲" : "▼"}</span>
                        </button>

                        {mobileSubmenuOpen[idx] && (
                          <ul className="mt-1 ml-4 border-l border-gray-300 pl-4">
                            {category.subcategories.map((subcat, subIdx) => (
                              <li key={subIdx}>
                                <Link
                                  to={subcat.link}
                                  className="block py-1 hover:text-[#154A84]"
                                  onClick={() => {
                                    setMenuOpen(false);
                                    setMobileSubmenuOpen({});
                                  }}
                                >
                                  {subcat.name}
                                </Link>
                              </li>
                            ))}
                          </ul>
                        )}
                      </li>
                    ))}
                  </ul>
                )}
              </li>

              {/* Blog with nested mobile submenu */}
              <li>
                <button
                  onClick={() => toggleMobileSubmenu("blog")}
                  className="w-full text-left py-2 hover:text-[#154A84] font-semibold flex justify-between items-center focus:outline-none"
                  aria-expanded={!!mobileSubmenuOpen["blog"]}
                  aria-haspopup="true"
                >
                  Blog
                  <span className="ml-2">{mobileSubmenuOpen["blog"] ? "▲" : "▼"}</span>
                </button>

                {mobileSubmenuOpen["blog"] && (
                  <ul className="mt-1 ml-4 border-l border-gray-300 pl-4">
                    {blogSubmenu.map((item, idx) => (
                      <li key={idx}>
                        <Link
                          to={item.link}
                          className="block py-1 hover:text-[#154A84]"
                          onClick={() => {
                            setMenuOpen(false);
                            setMobileSubmenuOpen({});
                          }}
                        >
                          {item.name}
                        </Link>
                      </li>
                    ))}
                  </ul>
                )}
              </li>

              <li>
                <Link
                  to="/profile"
                  className="block py-2 hover:text-[#154A84]"
                  onClick={() => setMenuOpen(false)}
                >
                  Profile
                </Link>
              </li>
              <li>
                <Link
                  to="/contactus"
                  className="block py-2 hover:text-[#154A84]"
                  onClick={() => setMenuOpen(false)}
                >
                  Contact Us
                </Link>
              </li>
              <li>
                <Link
                  to="/reference"
                  className="block py-2 hover:text-[#154A84]"
                  onClick={() => setMenuOpen(false)}
                >
                  References
                </Link>
              </li>
            </ul>
          </div>
        )}
      </nav>
    </header>
  );
};

export default Navbar;
