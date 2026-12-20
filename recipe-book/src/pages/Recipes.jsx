import { Link } from "react-router-dom";
function Recipes ({recipes}){
    return(
<ul className="recipe-list">
    {recipes.map((recipe)=>{
        return(
        <li key={recipe.id} className="recipe-card">
            <div className="recipe-emoji">{recipe.emoji}</div>
            <Link to={`/recipes/${recipe.id}`} className="recipe-link">{recipe.title}</Link>
            <p>{recipe.description}</p>
        </li>
        );
    })}
</ul>
    );
}
export default Recipes;