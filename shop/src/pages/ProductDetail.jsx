import { useParams, Link } from "react-router-dom";
import { useState, useEffect, useContext } from "react";
import { CartContext } from "../context/CartContext";
import WishlistButton from "../components/WishlistButton";


function ProductDetail() {
    const { id } = useParams();
    const [product, setProduct] = useState(null);
    const [error, setError] = useState(null);
    const [loading, setLoading] = useState(true);
    const { cart, dispatch } = useContext(CartContext);
    useEffect(() => {
        setLoading(true)
        setError(null)
        fetch(`https://fakestoreapi.com/products/${id}`)
            .then((response) => {
                if (!response.ok) {
                    throw new Error("Failed to fetch product");
                }
                return response.json();
            })
            .then((data) => {
                setProduct(data);
            })
            .catch((err) => {
                setError(err.message);
            })
            .finally(() => {
                setLoading(false);
            });
    }, [id])
    if (loading) {
        return <p className="message">Loading...</p>;
    }

    if (error) {
        return <p className="message error">Something went wrong, please try again</p>;
    }
    if (!product) {
        return (
            <div className="product-detail">
                <h2>Product not found</h2>
                <Link to="/" className="back-link">Back to Products</Link>
            </div>
        )
    }
    return (
        <div className="product-detail">
            <div className="detail-image">
                <img alt={product.title} src={product.image}></img>
                <WishlistButton product={product} className="detail" />
                </div>
                <h2 className="product-title">{product.title}</h2>
                <p>{product.description}</p>
                <p className="product-price">{product.price.toFixed(2) + "$"}</p>
            

            <Link to="/" className="back-link">Back to Products</Link>
            <button
                className="add-btn"
                onClick={() => dispatch({ type: "ADD_ITEM", payload: product })}
            >
                Add to cart
            </button>
        </div>
    );

}
export default ProductDetail;