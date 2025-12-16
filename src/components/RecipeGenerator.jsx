import { useState } from 'react';
import Navbar from './Navbar';

const RecipeGenerator = () => {
  const [ingredients, setIngredients] = useState('');
  const [dietaryPreference, setDietaryPreference] = useState('All');
  const [recipes, setRecipes] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [customRecipeMode, setCustomRecipeMode] = useState(false);
  const [customRecipe, setCustomRecipe] = useState({
    title: '',
    ingredients: '',
    instructions: '',
  });

  // You would need to replace this with your actual API key from Spoonacular
  const API_KEY = '4fb495f6f8354963b9b89ef096145b22';

  const generateRecipes = async () => {
    if (!ingredients.trim()) {
      setError('Please enter at least one ingredient');
      return;
    }

    setLoading(true);
    setError('');
    
    try {
      const params = new URLSearchParams({
        apiKey: API_KEY,
        ingredients: ingredients,
        number: 5,
      });
      
      if (dietaryPreference !== 'All') {
        params.append('diet', dietaryPreference.toLowerCase());
      }
      
      const response = await fetch(
        `https://api.spoonacular.com/recipes/findByIngredients?${params}`
      );
      
      if (!response.ok) {
        throw new Error('Failed to fetch recipes');
      }
      
      const data = await response.json();
      
      if (data.length === 0) {
        setError('No recipes found with these ingredients. Try adding more ingredients or changing your dietary preference.');
      } else {
        setRecipes(data);
      }
    } catch (err) {
      setError('Error fetching recipes. Please try again later.');
      console.error('Error:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleAddCustomRecipe = () => {
    if (!customRecipe.title || !customRecipe.ingredients || !customRecipe.instructions) {
      setError('Please fill in all fields for your custom recipe');
      return;
    }
    
    const newRecipe = {
      id: Date.now(),
      title: customRecipe.title,
      image: '/api/placeholder/400/300',
      usedIngredientCount: 0,
      missedIngredientCount: 0,
      likes: 0,
      isCustom: true,
      ...customRecipe
    };
    
    setRecipes([newRecipe, ...recipes]);
    setCustomRecipe({
      title: '',
      ingredients: '',
      instructions: '',
    });
    setCustomRecipeMode(false);
  };

  return (
   
<>
<Navbar/>
    <div className="p-15 mt-10 max-w-4xl mx-auto bg-white rounded-lg shadow-md">
      <h1 className="text-4xl font-bold text-center text-green-600 mb-8">Recipe Generator</h1>
      
      {!customRecipeMode ? (
        <div>
          <div className="mb-6">
            <label className="block text-lg font-semibold mb-2">Enter Your Ingredients</label>
            <input
              type="text"
              value={ingredients}
              onChange={(e) => setIngredients(e.target.value)}
              placeholder="e.g., chocolate, butter, sugar"
              className="w-full p-3 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-green-500"
            />
          </div>
          
          <div className="mb-6">
            <label className="block text-lg font-semibold mb-2">Dietary Preference</label>
            <select
              value={dietaryPreference}
              onChange={(e) => setDietaryPreference(e.target.value)}
              className="w-full p-3 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-green-500"
            >
              <option value="All">All</option>
              <option value="Vegetarian">Vegetarian</option>
              <option value="Vegan">Vegan</option>
              <option value="Gluten-Free">Gluten-Free</option>
              <option value="Ketogenic">Ketogenic</option>
              <option value="Paleo">Paleo</option>
            </select>
          </div>
          
          <div className="flex gap-4 mb-8">
            <button
              onClick={generateRecipes}
              className="flex-1 bg-green-200 hover:bg-green-300 text-green-800 py-3 px-6 rounded flex items-center justify-center transition-colors"
              disabled={loading}
            >
              <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z"></path>
              </svg>
              {loading ? 'Generating...' : 'Generate Recipes'}
            </button>
            
            <button
              onClick={() => setCustomRecipeMode(true)}
              className="flex-1 bg-green-600 hover:bg-green-700 text-white py-3 px-6 rounded transition-colors"
            >
              Add Custom Recipe
            </button>
          </div>
        </div>
      ) : (
        <div className="mb-8">
          <h2 className="text-2xl font-semibold mb-4">Add Your Custom Recipe</h2>
          
          <div className="mb-4">
            <label className="block font-medium mb-1">Recipe Title</label>
            <input
              type="text"
              value={customRecipe.title}
              onChange={(e) => setCustomRecipe({...customRecipe, title: e.target.value})}
              placeholder="Recipe name"
              className="w-full p-3 border border-gray-300 rounded"
            />
          </div>
          
          <div className="mb-4">
            <label className="block font-medium mb-1">Ingredients</label>
            <textarea
              value={customRecipe.ingredients}
              onChange={(e) => setCustomRecipe({...customRecipe, ingredients: e.target.value})}
              placeholder="Enter ingredients, one per line"
              className="w-full p-3 border border-gray-300 rounded h-32"
            ></textarea>
          </div>
          
          <div className="mb-4">
            <label className="block font-medium mb-1">Instructions</label>
            <textarea
              value={customRecipe.instructions}
              onChange={(e) => setCustomRecipe({...customRecipe, instructions: e.target.value})}
              placeholder="Enter cooking instructions"
              className="w-full p-3 border border-gray-300 rounded h-40"
            ></textarea>
          </div>
          
          <div className="flex gap-4">
            <button
              onClick={handleAddCustomRecipe}
              className="flex-1 bg-green-600 hover:bg-green-700 text-white py-3 px-6 rounded"
            >
              Save Recipe
            </button>
            <button
              onClick={() => setCustomRecipeMode(false)}
              className="flex-1 bg-gray-200 hover:bg-gray-300 text-gray-800 py-3 px-6 rounded"
            >
              Cancel
            </button>
          </div>
        </div>
      )}
      
      {error && <div className="text-red-500 mb-4">{error}</div>}
      
      {recipes.length > 0 && (
        <div>
          <h2 className="text-2xl font-semibold mb-4">Recipes</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {recipes.map((recipe) => (
              <div key={recipe.id} className="border rounded-lg overflow-hidden shadow-sm hover:shadow-md transition-shadow">
                <img 
                  src={recipe.image || '/api/placeholder/400/300'} 
                  alt={recipe.title} 
                  className="w-full h-48 object-cover"
                />
                <div className="p-4">
                  <h3 className="text-xl font-semibold mb-2">{recipe.title}</h3>
                  
                  {recipe.isCustom ? (
                    <div>
                      <div className="mb-2">
                        <h4 className="font-medium">Ingredients:</h4>
                        <pre className="whitespace-pre-wrap text-sm">{recipe.ingredients}</pre>
                      </div>
                      <div>
                        <h4 className="font-medium">Instructions:</h4>
                        <pre className="whitespace-pre-wrap text-sm">{recipe.instructions}</pre>
                      </div>
                    </div>
                  ) : (
                    <div>
                      <p className="text-green-600 mb-1">
                        Uses {recipe.usedIngredientCount} of your ingredients
                      </p>
                      {recipe.missedIngredientCount > 0 && (
                        <p className="text-orange-500">
                          Needs {recipe.missedIngredientCount} more ingredients
                        </p>
                      )}
                      <div className="mt-2">
                        <a 
                          href={`https://spoonacular.com/recipes/${recipe.title.replace(/\s+/g, '-').toLowerCase()}-${recipe.id}`}
                          target="_blank" 
                          rel="noopener noreferrer"
                          className="text-blue-600 hover:underline"
                        >
                          View Complete Recipe
                        </a>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
</>
  );
};
export default RecipeGenerator;