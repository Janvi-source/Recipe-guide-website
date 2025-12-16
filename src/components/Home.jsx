import React from "react";
import Navbar from "./Navbar.jsx";
import Hero from "./Hero.jsx";
import SectionSlider from "./SectionSlider.jsx";
import VideoSection from "./VideoSection.jsx";
import Footer from "./Footer.jsx";

const Home = () => {
  return (
    <div className="font-sans">
      <Navbar />
      <Hero />

      <div className="text-center mt-4 text-lg font-semibold">🥗 Eat Healthy, Live Healthy! 🥗</div>

      <SectionSlider
        title="🍹 Healthy Beverages 🍹"
        items={[
          { src: "/smootie.jpg", text: "Green Detox Smoothie", link: "page1.html" },
          { src: "/turmeric.jpeg", text: "Turmeric Golden Milk" },
          { src: "/lh.jpeg", text: "Lemon Honey Water" },
          { src: "/coconut.jpeg", text: "Fresh Coconut Water" },
          { src: "/milkshake.avif", text: "Healthy Milkshake" },
          { src: "/water.jpg", text: "Fruit Infused Water for Hydration" },
          { src: "/green.jpg", text: "Green Tea for Antioxidants" },
          { src: "/juice.avif", text: "Juice" },
        ]}
      />

      <SectionSlider
        title="🍳 Healthy Breakfast 🍳"
        items={[
          { src: "/meal.png", text: "Oatmeal with Honey" },
          { src: "/av.jpeg", text: "Avocado Toast" },
          { src: "/egg.jpg", text: "Scrambled Eggs with Spinach" },
          { src: "/yogut.jpeg", text: "Greek Yogurt with Berries" },
          { src: "/toast.jpeg", text: "Whole Grain Toast with Almond Butter" },
          { src: "/bowl.jpg", text: "Smoothie Bowl with Granola" },
          { src: "/burito.jpg", text: "Breakfast Burrito with Scrambled Eggs" },
          { src: "/cottage.jpg", text: "Cottage Cheese with Fresh Fruit" },
        ]}
      />

      <div className="text-center mt-4 text-lg font-semibold">🍏 Balanced Diet, Happy Life! 🍏</div>

      <VideoSection />

      <SectionSlider
        title="🍔 Healthy Lunch 🍔"
        items={[
          { src: "/salad.jpg", text: "Quinoa & Veggie Salad" },
          { src: "/chicken-bowl.jpg", text: "Grilled Chicken Bowl" },
          { src: "/lentil.jpg", text: "Lentil Soup with Whole Grain Bread" },
          { src: "/grilled.jpg", text: "Grilled Panini with Avocado" },
          { src: "/quinoa.jpg", text: "Quinoa Bowl with Roasted Vegetables" },
          { src: "/chickpea.jpg", text: "Chickpea Salad with Whole Grain Crackers" },
          { src: "/grilledchicken.jpg", text: "Grilled Chicken Wrap with Hummus" },
          { src: "/veggie.jpg", text: "Veggie Burger with Sweet Potato Fries" },
        ]}
      />

      <div className="text-center mt-4 text-lg font-semibold">💪 Eat Smart, Stay Strong! 💪</div>

      <SectionSlider
        title="🍴 Healthy Dinner 🍴"
        items={[
          { src: "/soup.jpg", text: "Tomato Basil Soup" },
          { src: "/salmon.jpg", text: "Grilled Salmon" },
          { src: "/spaghetti.jpg", text: "Spaghetti with Baked Brie, Mushrooms & Spinach" },
          { src: "/curry.jpg", text: "Lentil Curry with Brown Rice" },
          { src: "/pizza.jpg", text: "pizza" },
          { src: "/redsauce.jpg", text: "Red sauce pasta" },
          { src: "/tofu.jpg", text: "Stir Fry with Tofu and Mixed Vegetables" },
        ]}
      />

      <Footer />
    </div>
  );
};

export default Home;
