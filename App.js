import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import CustomNavbar from "./components/Navbar";
import HeroSection from "./components/HeroSection";
import Footer from "./components/Footer";
import About from "./components/about";
import Rooms from "./components/rooms";
import Resturent from "./components/resturent";
import Spa from "./components/spa";
import Contact from "./components/Contact";

function App() {
  return (
    <BrowserRouter>
      <CustomNavbar />

      <Routes>
        <Route
          path="/"
          element={
            <>
              <HeroSection />
              <Footer />
            </>
          }
        />

        <Route
          path="/about"
          element={
            <>
              <About />
              <Footer />
            </>
          }
        />

        <Route
          path="/rooms"
          element={
            <>
              <Rooms />
              <Footer />
            </>
          }
        />

        
        <Route
          path="/resturent"
          element={
            <>
              <Resturent />
              <Footer />
            </>
          }
        />

        <Route
          path="/spa"
          element={
            <>
              <Spa />
              <Footer />
            </>
          }
        />

        
        <Route
          path="/contact"
          element={
            <>
              <Contact />
              <Footer />
            </>
          }
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;