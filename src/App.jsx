
import React from "react";
import { Routes, Route } from "react-router-dom";
import Home from "./components/Home.jsx";
import RecipeGenerator from "./components/RecipeGenerator.jsx"; // example for your smoothie link
import AboutUs from './components/AboutUs.jsx'
import Health from './components/Health.jsx'
// import NotFound from "./pages/NotFound.jsx";

const App = () => {
  return (
    
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/recipes" element={<RecipeGenerator />} />
        <Route path="/about" element={<AboutUs />} />
        <Route path="/health" element={<Health/>}/>
        {/* <Route path="*" element={<NotFound />} /> */}
      </Routes>
  
  );
};

export default App;
