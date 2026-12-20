import './App.css';
import Home from "./pages/Home";
import About from "./pages/About";
import Recipes from "./pages/Recipes";
import RecipeDetail from "./pages/RecipeDetail";
import NotFound from "./pages/NotFound";
import Layout from "./components/Layout";
import AddRecipe from "./pages/AddRecipe";
import data from './data/recipes';
import { Routes, Route} from 'react-router-dom';
import { useEffect, useState } from 'react';

function App() {
  const [recipes, setRecipes] = useState(() => {
  try {
    const savedRecipes = localStorage.getItem("recipes");
    return savedRecipes ? JSON.parse(savedRecipes) : data;
  } catch (error) {
    return data;
  }
});
  useEffect(()=>{
    localStorage.setItem("recipes",JSON.stringify(recipes));
  },[recipes]);
  function addRecipe(title, description,emoji) {
    const newRecipe = {
      id: recipes.length + 1,
      title: title,
      description: description,
      emoji: emoji.trim() ||"🍽️"
    };

    setRecipes([...recipes, newRecipe]);
    return newRecipe.id;
  }


  return (
    <div>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<Home />}></Route>
          <Route path="/about" element={<About />}></Route>
          <Route path="/recipes" element={<Recipes recipes={recipes} />}></Route>
          <Route path="/recipes/:id" element={<RecipeDetail recipes={recipes} />}></Route>
          <Route path="/addRecipe" element={<AddRecipe addRecipe={addRecipe}/>}></Route>
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </div >
  )
}

export default App
