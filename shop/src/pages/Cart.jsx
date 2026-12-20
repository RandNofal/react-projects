import { useContext } from "react";
import { CartContext } from "../context/CartContext";
import { Link } from "react-router-dom";
function Cart() {
    const { cart, dispatch } = useContext(CartContext);
    if (cart.length === 0) {
        return <p className="message">Your cart is empty.</p>;
    }
    const total = cart.reduce((acc, item) => {
        return acc + (item.price * item.quantity);
    }, 0);

    return (
        <div className="cart">
            <h2>Your Cart</h2>
            {cart.map((item) => (
                <div className="cart-item" key={item.id}>
                    <img src={item.image} alt={item.title}></img>
                    <p>{item.title}</p>
                    <p>{item.price.toFixed(2) + "$"}</p>
                    <p>Quantity: {item.quantity}</p>
                    <button className="remove-btn"
                        onClick={() => dispatch({ type: "REMOVE_ITEM", payload: item.id })}>Remove</button>
                    <button className="qty-btn"
                        onClick={() => dispatch({ type: "INCREASE", payload: item.id })}>+</button>
                    <button className="qty-btn"
                        onClick={() => dispatch({ type: "DECREASE", payload: item.id })}>-</button>
                </div>
            ))}
            <p className="cart-total">Total: {total.toFixed(2)}$</p>
            <Link to="/checkout" className="checkout-link">Go to checkout</Link>

        </div>
    );

}
export default Cart;