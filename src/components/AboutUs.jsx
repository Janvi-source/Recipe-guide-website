import { useState } from "react";
import { Calculator, Search, Utensils, Coffee, Sunrise, Sun, Moon } from "lucide-react";
import Navbar from "./Navbar";
export default function AboutUs() {
  const [activeTab, setActiveTab] = useState("problem");

  return (
    <>
    <Navbar/>
    <div className="container mx-auto px-4 py-12 max-w-6xl">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold tracking-tight mb-4">About Our AI-Powered Recipe Guide</h1>
        <p className="text-lg text-gray-600 max-w-3xl mx-auto">
          Revolutionizing meal planning with personalized, health-focused recipe recommendations
        </p>
      </div>

      {/* Custom Tabs instead of Shadcn UI Tabs */}
      <div className="w-full mb-12">
        <div className="grid w-full grid-cols-3 mb-4">
          <button
            className={`py-2 px-4 font-medium ${
              activeTab === "problem"
                ? "bg-green-500 text-white"
                : "bg-gray-100 text-gray-700 hover:bg-gray-200"
            } transition-colors rounded-l-lg`}
            onClick={() => setActiveTab("problem")}
          >
            The Problem
          </button>
          <button
            className={`py-2 px-4 font-medium ${
              activeTab === "solution"
                ? "bg-green-500 text-white"
                : "bg-gray-100 text-gray-700 hover:bg-gray-200"
            } transition-colors`}
            onClick={() => setActiveTab("solution")}
          >
            Our Solution
          </button>
          <button
            className={`py-2 px-4 font-medium ${
              activeTab === "mission"
                ? "bg-green-500 text-white"
                : "bg-gray-100 text-gray-700 hover:bg-gray-200"
            } transition-colors rounded-r-lg`}
            onClick={() => setActiveTab("mission")}
          >
            Our Mission
          </button>
        </div>

        {/* Tab Content */}
        <div className="p-6 bg-gray-50 rounded-lg dark:bg-gray-800">
          {activeTab === "problem" && (
            <div>
              <h2 className="text-2xl font-bold mb-4">The Problem We're Solving</h2>
              <p className="mb-4">
                Traditional recipe websites offer static content with limited personalization, making it difficult for users
                to find meals that align with their specific health needs. These platforms often lack intelligent features
                such as:
              </p>
              <ul className="list-disc pl-6 space-y-2 mb-4">
                <li>Health-based filtering systems</li>
                <li>Dietary recommendations tailored to individual needs</li>
                <li>Disease-specific food suggestions</li>
                <li>Integration of tools like BMR calculators</li>
                <li>AI-driven search capabilities that guide users toward healthier choices</li>
              </ul>
              <p>
                This creates a gap in providing customized and health-oriented meal planning solutions, especially for
                individuals with specific dietary restrictions or medical conditions.
              </p>
            </div>
          )}

          {activeTab === "solution" && (
            <div>
              <h2 className="text-2xl font-bold mb-4">Our Innovative Solution</h2>
              <p className="mb-4">
                The AI-Powered Recipe Guide Website is a health-focused platform offering curated recipes under Beverages,
                Breakfast, Lunch, and Dinner. It features a BMR calculator to guide meal choices and an AI-powered search
                bar that suggests foods based on diseases or health conditions.
              </p>
              <p>
                Our project combines smart health recommendations with simple and effective meal planning, creating a
                personalized experience that helps users make better dietary choices aligned with their health goals.
              </p>
            </div>
          )}

          {activeTab === "mission" && (
            <div>
              <h2 className="text-2xl font-bold mb-4">Our Mission & Vision</h2>
              <p className="mb-4">
                We believe that healthy eating should be accessible, personalized, and enjoyable for everyone. Our mission
                is to bridge the gap between nutrition science and everyday meal planning through technology.
              </p>
              <p>
                By combining AI-powered recommendations with user-friendly design, we aim to make health-conscious eating a
                seamless part of daily life, regardless of dietary restrictions or health conditions.
              </p>
            </div>
          )}
        </div>
      </div>

      {/* Feature Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
        <div className="border rounded-lg shadow-sm p-6">
          <div className="mb-4">
            <div className="flex items-center gap-2 font-bold text-xl mb-1">
              <Search className="h-5 w-5 text-green-500" />
              AI-Powered Search
            </div>
            <p className="text-gray-500 text-sm">Intelligent food recommendations based on health conditions</p>
          </div>
          <p>
            Our advanced AI search engine understands the relationship between foods and health conditions, providing
            personalized recommendations that support your specific health needs and dietary goals.
          </p>
        </div>

        <div className="border rounded-lg shadow-sm p-6">
          <div className="mb-4">
            <div className="flex items-center gap-2 font-bold text-xl mb-1">
              <Calculator className="h-5 w-5 text-green-500" />
              BMR Calculator
            </div>
            <p className="text-gray-500 text-sm">Personalized caloric guidance for better meal planning</p>
          </div>
          <p>
            Our integrated Basal Metabolic Rate calculator helps you understand your body's energy needs, allowing for
            more informed decisions about portion sizes and meal composition tailored to your health goals.
          </p>
        </div>
      </div>

      {/* Recipe Categories */}
      <h2 className="text-2xl font-bold mb-6">Recipe Categories</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 mb-12">
        <div className="border rounded-lg shadow-sm overflow-hidden bg-gradient-to-br from-blue-50 to-cyan-50 dark:from-blue-900 dark:to-cyan-900">
          <div className="p-4 pb-2">
            <div className="flex items-center gap-2 font-bold text-lg">
              <Coffee className="h-5 w-5 text-blue-500" />
              Beverages
            </div>
          </div>
          <div className="px-4 pb-4">
            <p className="text-sm">Healthy drinks to keep you hydrated and nourished throughout the day</p>
          </div>
        </div>

        <div className="border rounded-lg shadow-sm overflow-hidden bg-gradient-to-br from-amber-50 to-yellow-50 dark:from-amber-900 dark:to-yellow-900">
          <div className="p-4 pb-2">
            <div className="flex items-center gap-2 font-bold text-lg">
              <Sunrise className="h-5 w-5 text-amber-500" />
              Breakfast
            </div>
          </div>
          <div className="px-4 pb-4">
            <p className="text-sm">Nutritious morning meals to energize your day and support your health goals</p>
          </div>
        </div>

        <div className="border rounded-lg shadow-sm overflow-hidden bg-gradient-to-br from-orange-50 to-red-50 dark:from-orange-900 dark:to-red-900">
          <div className="p-4 pb-2">
            <div className="flex items-center gap-2 font-bold text-lg">
              <Sun className="h-5 w-5 text-orange-500" />
              Lunch
            </div>
          </div>
          <div className="px-4 pb-4">
            <p className="text-sm">Balanced midday options that provide sustained energy and essential nutrients</p>
          </div>
        </div>

        <div className="border rounded-lg shadow-sm overflow-hidden bg-gradient-to-br from-purple-50 to-indigo-50 dark:from-purple-900 dark:to-indigo-900">
          <div className="p-4 pb-2">
            <div className="flex items-center gap-2 font-bold text-lg">
              <Moon className="h-5 w-5 text-purple-500" />
              Dinner
            </div>
          </div>
          <div className="px-4 pb-4">
            <p className="text-sm">Wholesome evening meals designed for optimal nutrition and satisfaction</p>
          </div>
        </div>
      </div>

      {/* Objectives */}
      <div className="bg-gray-50 dark:bg-gray-800 rounded-lg p-6 mb-12">
        <h2 className="text-2xl font-bold mb-4">Our Objectives</h2>
        <ul className="space-y-3">
          <li className="flex items-start gap-3">
            <div className="bg-green-100 dark:bg-green-800 rounded-full p-1 mt-0.5">
              <Utensils className="h-4 w-4 text-green-600 dark:text-green-400" />
            </div>
            <span>Promote healthy eating habits through personalized meal suggestions</span>
          </li>
          <li className="flex items-start gap-3">
            <div className="bg-green-100 dark:bg-green-800 rounded-full p-1 mt-0.5">
              <Utensils className="h-4 w-4 text-green-600 dark:text-green-400" />
            </div>
            <span>Provide curated recipes categorized under Beverages, Breakfast, Lunch, and Dinner</span>
          </li>
          <li className="flex items-start gap-3">
            <div className="bg-green-100 dark:bg-green-800 rounded-full p-1 mt-0.5">
              <Utensils className="h-4 w-4 text-green-600 dark:text-green-400" />
            </div>
            <span>Calculate and utilize BMR to guide users toward appropriate food choices</span>
          </li>
          <li className="flex items-start gap-3">
            <div className="bg-green-100 dark:bg-green-800 rounded-full p-1 mt-0.5">
              <Utensils className="h-4 w-4 text-green-600 dark:text-green-400" />
            </div>
            <span>Offer AI-powered food recommendations based on specific diseases or health conditions</span>
          </li>
          <li className="flex items-start gap-3">
            <div className="bg-green-100 dark:bg-green-800 rounded-full p-1 mt-0.5">
              <Utensils className="h-4 w-4 text-green-600 dark:text-green-400" />
            </div>
            <span>Simplify meal planning through a clean and user-friendly interface</span>
          </li>
          <li className="flex items-start gap-3">
            <div className="bg-green-100 dark:bg-green-800 rounded-full p-1 mt-0.5">
              <Utensils className="h-4 w-4 text-green-600 dark:text-green-400" />
            </div>
            <span>Encourage health awareness by integrating nutrition-focused features</span>
          </li>
        </ul>
      </div>

      {/* Call to Action */}
      <div className="text-center">
        <h2 className="text-2xl font-bold mb-4">Join Us on Our Mission</h2>
        <p className="text-lg text-gray-600 max-w-3xl mx-auto mb-6">
          Together, we can transform the way people approach meal planning and healthy eating through personalized,
          AI-powered guidance.
        </p>
        <button className="bg-green-500 hover:bg-green-600 text-white font-medium py-2 px-6 rounded-md transition-colors">
          Get Started
        </button>
      </div>
    </div>
    
    </>
  );
}