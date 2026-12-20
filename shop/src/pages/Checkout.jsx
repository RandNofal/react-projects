import { useState, useContext } from "react";
import { useNavigate, Link } from "react-router-dom";
import { CartContext } from "../context/CartContext";
function Checkout() {
    const [form, setForm] = useState({ fullName: "", email: "", address: "", city: "" });
    const [errors, setErrors] = useState({});
    const navigate = useNavigate();
    const { cart, dispatch } = useContext(CartContext);

    const total = cart.reduce((acc, curr) => {
        return acc + (curr.quantity * curr.price);
    }, 0);
    function handleChange(e) {
        setForm({ ...form, [e.target.name]: e.target.value });
    }
    function handleSubmit(e) {
        e.preventDefault();
        if (validate(form)) {
            navigate("/confirmation", { state: { fullName: form.fullName, items: cart, total: total } });
            dispatch({ type: "CLEAR_CART" });
        }
    }
    function validate(values) {
        const newErrors = {};

        if (!values.fullName.trim()) {
            newErrors.fullName = "Name is required";
        }

        if (!values.email.trim() || !values.email.includes("@")) {
            newErrors.email = "Valid email is required";
        }

        if (!values.address.trim()) {
            newErrors.address = "Address is required";
        }

        if (!values.city.trim()) {
            newErrors.city = "City is required";
        }

        setErrors(newErrors);

        return Object.keys(newErrors).length === 0;
    }
    if (cart.length === 0) {
        return (
            <div className="checkout">
                <p>The cart is empty.</p>
                <Link to="/" className="back-link">Go back</Link>
            </div>
        )
    }
    return (
        <div className="checkout">
            <h2>Checkout</h2>
            <form className="checkout-form" onSubmit={handleSubmit} noValidate>
                <label>Full name<input name="fullName" value={form.fullName} onChange={handleChange} />
                    {errors.fullName && <span className="field-error">{errors.fullName}</span>}</label>
                <label>Email<input name="email" type="email" value={form.email} onChange={handleChange} />
                    {errors.email && <span className="field-error">{errors.email}</span>}</label>
                <label>Address <input name="address" value={form.address} onChange={handleChange} />
                    {errors.address && <span className="field-error">{errors.address}</span>}</label>
                <label>City<input name="city" value={form.city} onChange={handleChange} />
                    {errors.city && <span className="field-error">{errors.city}</span>}</label>
                <button type="submit">Place order</button>
            </form>
        </div>
    )
}
export default Checkout;