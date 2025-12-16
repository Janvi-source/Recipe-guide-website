import { useState, useEffect } from "react";
import Navbar from "./Navbar";

export default function EnhancedBMICalculator() {
  const [height, setHeight] = useState("");
  const [weight, setWeight] = useState("");
  const [age, setAge] = useState("");
  const [gender, setGender] = useState("male");
  const [activityLevel, setActivityLevel] = useState("moderate");
  const [unit, setUnit] = useState("metric");
  const [bmi, setBmi] = useState(null);
  const [category, setCategory] = useState("");
  const [foodRecommendations, setFoodRecommendations] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [dailyCalories, setDailyCalories] = useState(null);
  const [error, setError] = useState("");

  const calculateBMI = () => {
    if (!height || !weight || !age) {
      setError("Please enter all required fields");
      return;
    }

    setError("");
    let bmiValue;
    if (unit === "metric") {
      // Metric: weight(kg) / height(m)²
      const heightInMeters = height / 100;
      bmiValue = weight / (heightInMeters * heightInMeters);
    } else {
      // Imperial: (weight(lbs) * 703) / height(inches)²
      bmiValue = (weight * 703) / (height * height);
    }

    setBmi(bmiValue.toFixed(1));

    // Determine BMI category
    let categoryResult;
    if (bmiValue < 18.5) {
      categoryResult = "Underweight";
    } else if (bmiValue < 25) {
      categoryResult = "Normal weight";
    } else if (bmiValue < 30) {
      categoryResult = "Overweight";
    } else {
      categoryResult = "Obesity";
    }
    setCategory(categoryResult);
    
    // Calculate estimated daily calories
    calculateDailyCalories(bmiValue, categoryResult);
    
    // Get food recommendations based on category
    getFoodRecommendations(categoryResult);
  };

  const calculateDailyCalories = (bmiValue, categoryResult) => {
    // Calculate BMR using Mifflin-St Jeor Equation
    let bmr;
    const weightInKg = unit === "metric" ? parseFloat(weight) : parseFloat(weight) / 2.205;
    const heightInCm = unit === "metric" ? parseFloat(height) : parseFloat(height) * 2.54;
    
    if (gender === "male") {
      bmr = 10 * weightInKg + 6.25 * heightInCm - 5 * parseFloat(age) + 5;
    } else {
      bmr = 10 * weightInKg + 6.25 * heightInCm - 5 * parseFloat(age) - 161;
    }
    
    // Activity multipliers
    const activityMultipliers = {
      sedentary: 1.2,      // Little or no exercise
      light: 1.375,        // Light exercise 1-3 days/week
      moderate: 1.55,      // Moderate exercise 3-5 days/week
      active: 1.725,       // Hard exercise 6-7 days/week
      veryActive: 1.9      // Very hard exercise & physical job
    };
    
    const tdee = bmr * activityMultipliers[activityLevel];
    
    // Adjust calories based on BMI category
    let adjustedCalories = tdee;
    if (categoryResult === "Underweight") {
      adjustedCalories = tdee + 300; // Caloric surplus to gain weight
    } else if (categoryResult === "Overweight" || categoryResult === "Obesity") {
      adjustedCalories = tdee - 500; // Caloric deficit to lose weight
    }
    
    setDailyCalories(Math.round(adjustedCalories));
  };

  const getFoodRecommendations = (categoryResult) => {
    setIsLoading(true);
    
    // In a real implementation, this would call the Groq API
    // Simulating API call with setTimeout
    setTimeout(() => {
      let recommendations;
      
      switch(categoryResult) {
        case "Underweight":
          recommendations = [
            {
              category: "Protein-rich foods",
              items: ["Lean meats (chicken, turkey)", "Fatty fish (salmon, mackerel)", "Eggs", "Greek yogurt", "Cottage cheese", "Lentils and beans"],
              tips: "Aim for 1.6-2.2g of protein per kg of body weight to support muscle growth."
            },
            {
              category: "Healthy carbohydrates",
              items: ["Whole grain bread", "Brown rice", "Oatmeal", "Sweet potatoes", "Quinoa", "Whole wheat pasta"],
              tips: "Include complex carbs with each meal for sustained energy."
            },
            {
              category: "Nutrient-dense fats",
              items: ["Avocados", "Nuts and seeds", "Olive oil", "Nut butters", "Full-fat dairy", "Dark chocolate"],
              tips: "Healthy fats are calorie-dense and help with weight gain."
            },
            {
              category: "Nutritious snacks",
              items: ["Trail mix", "Smoothies with protein", "Hummus with pita", "Cheese and fruit", "Energy bars", "Dried fruits"],
              tips: "Eat 5-6 smaller meals throughout the day instead of 3 large ones."
            }
          ];
          break;
        case "Normal weight":
          recommendations = [
            {
              category: "Balanced proteins",
              items: ["Lean meats", "Fish", "Tofu", "Beans and legumes", "Eggs", "Low-fat dairy products"],
              tips: "Maintain a balanced protein intake of about 0.8-1.2g per kg of body weight."
            },
            {
              category: "Complex carbohydrates",
              items: ["Whole grains", "Brown rice", "Quinoa", "Steel-cut oats", "Barley", "Bulgur"],
              tips: "Choose fiber-rich carbs to maintain steady energy levels."
            },
            {
              category: "Healthy fats",
              items: ["Olive oil", "Avocados", "Nuts and seeds", "Fatty fish", "Olives", "Chia seeds"],
              tips: "Include sources of omega-3 and monounsaturated fats daily."
            },
            {
              category: "Fruits and vegetables",
              items: ["Leafy greens", "Berries", "Citrus fruits", "Cruciferous vegetables", "Colorful produce", "Fresh herbs"],
              tips: "Aim for at least 5 servings of fruits and vegetables daily."
            }
          ];
          break;
        case "Overweight":
          recommendations = [
            {
              category: "Lean proteins",
              items: ["Chicken breast", "Turkey", "White fish", "Tofu and tempeh", "Greek yogurt", "Egg whites"],
              tips: "Prioritize protein at each meal to maintain muscle and increase satiety."
            },
            {
              category: "Fiber-rich foods",
              items: ["Vegetables", "Berries", "Legumes", "Psyllium husk", "Chia seeds", "Whole grains"],
              tips: "High-fiber foods keep you full longer and help control appetite."
            },
            {
              category: "Low-calorie snacks",
              items: ["Cucumber slices", "Bell peppers", "Air-popped popcorn", "Broth-based soups", "Celery with hummus", "Sugar-free jello"],
              tips: "Choose snacks under 150 calories that are high in volume and nutrients."
            },
            {
              category: "Metabolism boosters",
              items: ["Green tea", "Chili peppers", "Cinnamon", "Ginger", "Water with lemon", "Black coffee"],
              tips: "These can slightly increase metabolism, best paired with regular exercise."
            }
          ];
          break;
        case "Obesity":
          recommendations = [
            {
              category: "High-protein, low-calorie foods",
              items: ["Skinless chicken breast", "Egg whites", "White fish", "Non-fat Greek yogurt", "Lean beef", "Protein powder"],
              tips: "Higher protein intake helps preserve muscle mass during weight loss."
            },
            {
              category: "Non-starchy vegetables",
              items: ["Leafy greens", "Broccoli", "Cauliflower", "Zucchini", "Bell peppers", "Mushrooms"],
              tips: "Fill half your plate with these low-calorie, nutrient-dense options."
            },
            {
              category: "Hunger-reducing foods",
              items: ["Water-rich fruits", "Oatmeal", "Bone broth", "Beans", "Salad greens", "Potatoes"],
              tips: "These foods have high satiety value, keeping you fuller longer."
            },
            {
              category: "Anti-inflammatory options",
              items: ["Fatty fish (salmon)", "Berries", "Turmeric", "Olive oil", "Nuts", "Avocado"],
              tips: "Reducing inflammation supports overall health and weight management."
            }
          ];
          break;
        default:
          recommendations = [];
      }
      
      setFoodRecommendations(recommendations);
      setIsLoading(false);
    }, 1000);
  };

  const resetForm = () => {
    setHeight("");
    setWeight("");
    setAge("");
    setBmi(null);
    setCategory("");
    setFoodRecommendations([]);
    setDailyCalories(null);
    setError("");
  };

  return (
    <>
    <Navbar/>
    <div className="max-w-3xl mt-6 mx-auto bg-white rounded-xl shadow-md overflow-hidden">
      <div className="p-6">
        <h2 className="text-2xl font-bold text-center mb-6">Health & Nutrition Calculator</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Left column - Input fields */}
          <div>
            <div className="mb-4">
              <label className="block text-gray-700 mb-2">Units</label>
              <div className="flex gap-4">
                <label className="inline-flex items-center">
                  <input
                    type="radio"
                    className="form-radio"
                    value="metric"
                    checked={unit === "metric"}
                    onChange={() => {
                      setUnit("metric");
                      resetForm();
                    }}
                  />
                  <span className="ml-2">Metric (cm/kg)</span>
                </label>
                <label className="inline-flex items-center">
                  <input
                    type="radio"
                    className="form-radio"
                    value="imperial"
                    checked={unit === "imperial"}
                    onChange={() => {
                      setUnit("imperial");
                      resetForm();
                    }}
                  />
                  <span className="ml-2">Imperial (in/lbs)</span>
                </label>
              </div>
            </div>

            <div className="mb-4">
              <label className="block text-gray-700 mb-2">
                Height {unit === "metric" ? "(cm)" : "(inches)"}
              </label>
              <input
                type="number"
                className="w-full p-2 border rounded"
                value={height}
                onChange={(e) => setHeight(e.target.value)}
                placeholder={unit === "metric" ? "e.g., 170" : "e.g., 67"}
              />
            </div>

            <div className="mb-4">
              <label className="block text-gray-700 mb-2">
                Weight {unit === "metric" ? "(kg)" : "(lbs)"}
              </label>
              <input
                type="number"
                className="w-full p-2 border rounded"
                value={weight}
                onChange={(e) => setWeight(e.target.value)}
                placeholder={unit === "metric" ? "e.g., 65" : "e.g., 150"}
              />
            </div>
            
            <div className="mb-4">
              <label className="block text-gray-700 mb-2">Age</label>
              <input
                type="number"
                className="w-full p-2 border rounded"
                value={age}
                onChange={(e) => setAge(e.target.value)}
                placeholder="e.g., 30"
              />
            </div>
            
            <div className="mb-4">
              <label className="block text-gray-700 mb-2">Gender</label>
              <select 
                className="w-full p-2 border rounded"
                value={gender}
                onChange={(e) => setGender(e.target.value)}
              >
                <option value="male">Male</option>
                <option value="female">Female</option>
              </select>
            </div>
            
            <div className="mb-4">
              <label className="block text-gray-700 mb-2">Activity Level</label>
              <select 
                className="w-full p-2 border rounded"
                value={activityLevel}
                onChange={(e) => setActivityLevel(e.target.value)}
              >
                <option value="sedentary">Sedentary (little or no exercise)</option>
                <option value="light">Light (exercise 1-3 days/week)</option>
                <option value="moderate">Moderate (exercise 3-5 days/week)</option>
                <option value="active">Active (exercise 6-7 days/week)</option>
                <option value="veryActive">Very Active (intense exercise daily)</option>
              </select>
            </div>

            {error && (
              <div className="mb-4 p-2 bg-red-100 text-red-700 rounded">
                {error}
              </div>
            )}

            <div className="flex space-x-2">
              <button
                onClick={calculateBMI}
                className="bg-blue-500 hover:bg-blue-600 text-white py-2 px-4 rounded w-full"
              >
                Calculate
              </button>
              <button
                onClick={resetForm}
                className="bg-gray-300 hover:bg-gray-400 text-gray-800 py-2 px-4 rounded w-1/3"
              >
                Reset
              </button>
            </div>
          </div>
          
          {/* Right column - Results */}
          <div>
            {bmi && (
              <div className="p-4 bg-gray-100 rounded mb-4">
                <h3 className="font-bold text-xl mb-2">Your Results</h3>
                <div className="flex items-center mb-2">
                  <div className="w-24 font-semibold">BMI:</div>
                  <div>{bmi}</div>
                </div>
                <div className="flex items-center mb-2">
                  <div className="w-24 font-semibold">Category:</div>
                  <div 
                    className={`font-medium ${
                      category === "Normal weight" 
                        ? "text-green-600" 
                        : category === "Underweight" 
                          ? "text-yellow-600" 
                          : "text-red-600"
                    }`}
                  >
                    {category}
                  </div>
                </div>
                {dailyCalories && (
                  <div className="flex items-center mb-2">
                    <div className="w-24 font-semibold">Daily Calories:</div>
                    <div>{dailyCalories} kcal</div>
                  </div>
                )}
                
                <div className="mt-2 text-sm text-gray-600">
                  <p>BMI Categories:</p>
                  <ul className="list-disc ml-5">
                    <li>Underweight: Below 18.5</li>
                    <li>Normal weight: 18.5-24.9</li>
                    <li>Overweight: 25-29.9</li>
                    <li>Obesity: 30 and above</li>
                  </ul>
                </div>
              </div>
            )}
          </div>
        </div>
        
        {/* Food recommendations section */}
        {isLoading && (
          <div className="mt-6 text-center">
            <p>Loading personalized recommendations...</p>
          </div>
        )}
        
        {foodRecommendations.length > 0 && (
          <div className="mt-6">
            <h3 className="text-xl font-bold mb-4">Personalized Food Recommendations</h3>
            <p className="mb-4 text-gray-700">
              Based on your {category.toLowerCase()} BMI of {bmi}, here are some dietary recommendations to help you achieve and maintain a healthy weight:
            </p>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {foodRecommendations.map((rec, index) => (
                <div key={index} className="bg-gray-50 p-4 rounded-lg border border-gray-200">
                  <h4 className="font-bold text-lg mb-2">{rec.category}</h4>
                  <ul className="list-disc ml-5 mb-2">
                    {rec.items.map((item, i) => (
                      <li key={i} className="text-gray-700">{item}</li>
                    ))}
                  </ul>
                  <p className="text-sm text-gray-600 italic">{rec.tips}</p>
                </div>
              ))}
            </div>
            
            <div className="mt-6 p-4 bg-blue-50 rounded-lg border border-blue-100">
              <h4 className="font-bold text-lg mb-2">Next Steps for Your Health Journey</h4>
              <ul className="list-disc ml-5">
                <li className="mb-1">Track your daily calories and macronutrients using a food journal app</li>
                <li className="mb-1">Stay hydrated by drinking at least 8 glasses of water daily</li>
                <li className="mb-1">Incorporate regular physical activity appropriate for your current fitness level</li>
                <li className="mb-1">Consider consulting with a registered dietitian for personalized meal planning</li>
                <li className="mb-1">Re-evaluate your BMI every 4-6 weeks to track your progress</li>
              </ul>
            </div>
          </div>
        )}
      </div>
    </div>
    </>
  );
}