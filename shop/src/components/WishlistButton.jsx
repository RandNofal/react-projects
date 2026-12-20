import { useContext } from "react";
import { WishlistContext } from "../context/WishlistContext";

function WishlistButton({ product }) {
    const { wishlist,dispatch } = useContext(WishlistContext);

    const isWished = wishlist.some((item) => item.id === product.id);

    return (
        <button 
        onClick={() => dispatch({ type: "TOGGLE", payload: product })} type="button" 
        aria-label={isWished? "Remove from wishlist":"Add to wishlist"} className="wishlist-btn">
            {isWished ? "♥" : "♡"}
        </button>
    );
}

export default WishlistButton;