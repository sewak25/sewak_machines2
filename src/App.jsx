// App.jsx
import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Profile from "./pages/Profile";
import AboutUs from "./pages/AboutUs";
import ContactUs from "./pages/ContactUs";

import "./index.css";
import Products from "./pages/Products";
import Bolt from "./pages/Bolt";
import Nut from "./pages/Nut";
import Washer from "./pages/Washer";
import Rod from "./pages/Rod";
import Ubolt from "./pages/Ubolt";
import Pole from "./pages/Pole";
import Trailer from "./pages/Trailer";
import Technical from "./pages/Technical";
import Global from "./pages/Global"
import Coupler from "./pages/Coupler"
import Props from "./pages/Props"
import Formwork from "./pages/Formwork"
import Footer from "./components/Footer"
import Storage from "./pages/Storage"
import Ancillaries from "./pages/Ancillaries"
import System from "./pages/System"
import Reference from "./pages/Reference"
const App = () => {
  return (
    <Router>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/products" element={<Products />} />
        <Route path="/bolt" element={<Bolt />} />
        <Route path="/nut" element={<Nut />} />
        <Route path="/washer" element={<Washer />} />
        <Route path="/rod" element={<Rod />} />
        <Route path="/ubolt" element={<Ubolt />} />
        <Route path="/pole" element={<Pole />} />
        <Route path="/trailer" element={<Trailer />} />
        <Route path="/technical" element={<Technical />} />
         <Route path="/global" element={<Global />} />
         <Route path="/coupler" element={<Coupler />} />
         <Route path="/props" element={<Props />} />
         <Route path="/formwork" element={<Formwork />} />
         <Route path="/storage" element={<Storage />} />
         <Route path="/ancillaries" element={<Ancillaries />} />
         <Route path="/reference" element={<Reference />} />
          <Route path="/system" element={<System />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/aboutus" element={<AboutUs />} />
        <Route path="/contactus" element={<ContactUs />} />
        
      </Routes>
      <Footer/>
    </Router>
  );
};

export default App;
