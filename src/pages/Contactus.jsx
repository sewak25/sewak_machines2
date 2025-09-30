import React, { useState } from "react";
import { FaMapMarkerAlt, FaPhone, FaEnvelope } from "react-icons/fa";

const Contact = () => {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    service: "",
    message: "",
  });

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const { firstName, lastName, email, service, message } = formData;

    if (!firstName || !lastName || !email || !service || !message) {
      return;
    }

    setFormData({
      firstName: "",
      lastName: "",
      email: "",
      service: "",
      message: "",
    });
  };

  return (
    <div className="max-w-6xl mx-auto px-4 py-16 sm:px-6 lg:px-8 bg-gray-50 mt-5">
      {/* Header */}
      <div className="text-center mb-14">
        <h1 className="text-4xl font-extrabold text-[#154A84] mb-3">
          SEWAK MACHINE INDUSTRIES
        </h1>
        <p className="text-lg text-gray-600 italic mb-2">
          Building a future, one part at a time
        </p>
        <a
          href="https://www.sewakmachines.com"
          target="_blank"
          rel="noopener noreferrer"
          className="text-[#154A84] font-medium hover:underline"
        >
          www.sewakmachines.com
        </a>
      </div>

      {/* Contact Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
        {/* Contact Info */}
        <div className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition">
          <h2 className="text-2xl font-semibold text-gray-900 mb-6">
            Contact Information
          </h2>
          <div className="space-y-6">
            <div>
              <h3 className="font-semibold text-gray-800 mb-2">
                Company Details
              </h3>
              <p className="text-gray-600">Sewak Machine Industries</p>
            </div>

            <div className="flex items-center">
              <FaEnvelope className="text-[#154A84] mr-3" size={20} />
              <a
                href="mailto:info@sewakmachines.com"
                className="text-gray-700 hover:text-[#154A84] transition"
              >
                info@sewakmachines.com
              </a>
            </div>

            <div className="flex flex-col">
  <div className="flex items-center">
    <FaPhone className="text-[#154A84] mr-3" size={20} />
    <span className="text-gray-700">
      International Clients:{" "}
      <a href="tel:+0018583274596" className="hover:text-[#154A84] transition">
        +1-858-327-4596
      </a>
    </span>
  </div>
  <div className="flex items-center mt-4">
    <FaPhone className="text-[#154A84] mr-3" size={20} />
    <span className="text-gray-700">
      Domestic Clients:{" "}
      <a href="tel:+918181000005" className="hover:text-[#154A84] transition">
        +91-81810-00005
      </a>
    </span>
  </div>
  <div className="flex items-center mt-4">
    <FaPhone className="text-[#154A84] mr-3" size={20} />
    <span className="text-gray-700">
      Domestic Clients:{" "}
      <a href="tel:+919814030678" className="hover:text-[#154A84] transition">
        +91-98140-30678
      </a>
    </span>
  </div>
</div>


            <div className="flex items-start">
              <FaMapMarkerAlt className="text-[#154A84] mr-3 mt-1" size={20} />
              <address className="not-italic text-gray-700">
                D-94 Phase 5, Focal Point,
                <br />
                Ludhiana, Punjab, India
              </address>
            </div>
          </div>
        </div>

        {/* Contact Form */}
        <div className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">
            Generate a Request
          </h2>
          <form className="space-y-4" onSubmit={handleSubmit}>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="firstName"
                  className="block text-sm font-medium text-gray-700 mb-1"
                >
                  First Name
                </label>
                <input
                  type="text"
                  id="firstName"
                  name="firstName"
                  value={formData.firstName}
                  onChange={handleChange}
                  className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-[#154A84] focus:border-[#154A84] outline-none"
                  placeholder="First Name"
                />
              </div>
              <div>
                <label
                  htmlFor="lastName"
                  className="block text-sm font-medium text-gray-700 mb-1"
                >
                  Last Name
                </label>
                <input
                  type="text"
                  id="lastName"
                  name="lastName"
                  value={formData.lastName}
                  onChange={handleChange}
                  className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-[#154A84] focus:border-[#154A84] outline-none"
                  placeholder="Last Name"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="email"
                className="block text-sm font-medium text-gray-700 mb-1"
              >
                Email
              </label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-[#154A84] focus:border-[#154A84] outline-none"
                placeholder="Email"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Service
              </label>
              <select
                name="service"
                value={formData.service}
                onChange={handleChange}
                className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-[#154A84] focus:border-[#154A84] outline-none"
              >
                <option value="">Select a service</option>
                <option>Machine Parts</option>
                <option>Custom Fabrication</option>
                <option>Maintenance</option>
                <option>Other Inquiry</option>
              </select>
            </div>

            <div>
              <label
                htmlFor="message"
                className="block text-sm font-medium text-gray-700 mb-1"
              >
                Message
              </label>
              <textarea
                id="message"
                name="message"
                value={formData.message}
                onChange={handleChange}
                rows={4}
                className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-[#154A84] focus:border-[#154A84] outline-none"
                placeholder="Your message..."
              ></textarea>
            </div>

            <button
              type="submit"
              className="w-full cursor-pointer bg-[#154A84] text-white font-medium py-2 px-4 rounded-md hover:bg-blue-800 transition duration-300"
            >
              Submit
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Contact;
