import { useState } from "react";
import { useNavigate } from "react-router-dom";


function AddRecipe({ addRecipe }) {
    const [title, setTitle] = useState("");
    const [description, setDescription] = useState("");
    const [emoji,setEmoji]=useState("");
    const navigate = useNavigate();
    return (
        <form onSubmit={(event) => {
            event.preventDefault();
            if (!title.trim()) {
                return;
            }
            const id = addRecipe(title, description,emoji);
            navigate(`/recipes/${id}`);
        }} className="recipe-form">
            <input placeholder="Enter the recipe's title" value={title} onChange={(event) => {
                setTitle(event.target.value);
            }}></input>
            <input placeholder="Enter the recipe's Emoji" value={emoji} onChange={(event) => {
                setEmoji(event.target.value);
            }}></input>
            <textarea placeholder="Enter the recipe's description" value={description}
                onChange={(event) => {
                    setDescription(event.target.value);
                }}></textarea>
            <button className="form-button">Add</button>
        </form>
    );
} export default AddRecipe;