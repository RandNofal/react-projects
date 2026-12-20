import { useParams, Link } from "react-router-dom";

function RecipeDetail({recipes}) {
    const { id } = useParams();
    const recipe = recipes.find((r) => {
        return r.id === Number(id);
    })
    return (
        recipe ?
            <div className="recipe-detail">
                <div className="recipe-emoji">{recipe.emoji}</div>
                <h2>{recipe.title}</h2>
                <p>{recipe.description}</p>
                <Link to="/recipes" className="back-link">Back to recipes</Link>
            </div> :
            <div className="recipe-detail">
                <h2>Recipe not found</h2>
                <Link to="/recipes" className="back-link">Back to recipes</Link>
            </div>
    );

}
export default RecipeDetail;