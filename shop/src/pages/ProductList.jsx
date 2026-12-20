import { useState, useEffect, useContext } from "react";
import { CartContext } from "../context/CartContext";
import WishlistButton from "../components/WishlistButton";
import { Link } from "react-router-dom";

function ProductList() {
    const [products, setProducts] = useState([]);
    const [error, setError] = useState(null);
    const [loading, setLoading] = useState(true);
    const { cart, dispatch } = useContext(CartContext);
    useEffect(() => {
        fetch("https://fakestoreapi.com/products")
            .then((response) => {
                if (!response.ok) {
                    throw new Error("Failed to fetch products");
                }
                return response.json();
            })
            .then((data) => {
                setProducts(data);
            })
            .catch((err) => {
                setError(err.message);
            })
            .finally(() => {
                setLoading(false);
            });
    }, [])

    if (loading) {
        return <p className="message">Loading...</p>;
    }

    if (error) {
        return <p className="message error">Something went wrong, please try again</p>;
    }

    return (
        <div className="product-grid">
            {products.map((product) => {
                return (
                    <div key={product.id} className="product-card">
                        <img src={product.image} alt={product.title}></img>
                        <Link to={`/products/${product.id}`} className="product-title">
                            {product.title}
                        </Link>
                        <p className="product-price">{product.price.toFixed(2) + "$"}</p>
                        <p>{product.category}</p>
                        <button className="add-btn"
                            onClick={() => dispatch({ type: "ADD_ITEM", payload: product })}>Add to cart</button>
                        <WishlistButton product={product}/>   
                    </div>
                );
            })}
        </div>
    );
}
export default ProductList;