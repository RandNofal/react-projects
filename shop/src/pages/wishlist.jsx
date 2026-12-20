import { useContext } from "react";
import { Link } from "react-router-dom";
import { WishlistContext } from "../context/WishlistContext";
import WishlistButton from "../components/WishlistButton";

function Wishlist() {
    const { wishlist } = useContext(WishlistContext);

    if (wishlist.length === 0) {
        return <p className="message">Your wishlist is empty</p>;
    }

    return (
        <div className="product-grid">
            {wishlist.map((product) => (
                <div className="product-card" key={product.id}>
                    <img src={product.image} alt={product.title} />

                    <Link to={`/products/${product.id}`} className="product-title">
                        {product.title}
                    </Link>

                    <p>${product.price.toFixed(2)}</p>

                    <WishlistButton product={product} />
                </div>
            ))}
        </div>
    );
}

export default Wishlist;