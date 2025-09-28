import React from "react";
import "@fortawesome/fontawesome-free/css/all.min.css";
import Header from "./components/TopHeader";
import "./App.css";
import NavigationBar from "./components/NavigationBar";
import HeroSection from "./components/HeroSection";
import ProductCategory from "./components/ProductCategory";
import About from "./components/About";
const App = () => {
  return (
    <div>
      <Header />
      <NavigationBar />
      <HeroSection />
      <ProductCategory />
      <About />
    </div>
  );
};

export default App;
