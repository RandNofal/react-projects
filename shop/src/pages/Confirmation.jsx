import { useLocation, Link } from "react-router-dom";

function Confirmation() {
    const location = useLocation();
    if (!location.state) {
        return (
            <div className="checkout confirmation">
                <p>No order information found.</p>
                <Link to="/" className="back-link">Go back to Home</Link>
            </div>
        );
    }
    return (
        <div className="checkout confirmation">
            <h2>Thank you, {location.state.fullName}!</h2>
            <p>Your order has been placed successfully.</p>
            {location.state.items ? location.state.items.map((item) => {
                return (
                    <div key={item.id} className="order-item">
                        <p>{item.title}</p>
                        <p>quantity:{item.quantity}</p>
                        <p>price:{(item.quantity * item.price).toFixed(2) + "$"}</p>
                    </div>

                )
            }) : <></>}
            <p className="order-total">Total:{location.state.total.toFixed(2) + "$"}</p>
            <Link to="/" className="back-link">Continue shopping</Link>
        </div>
    );
}
export default Confirmation;