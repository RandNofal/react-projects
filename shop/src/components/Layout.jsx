import { Outlet, NavLink } from "react-router-dom";
import { useContext } from "react";
import { CartContext } from "../context/CartContext";
import { WishlistContext } from "../context/WishlistContext";
import Chatbot from "./Chatbot";
import ThemeToggle from "./ThemeToggle";
function Layout() {
    const {cart} = useContext(CartContext);
    const {wishlist}= useContext(WishlistContext);
    const totalItems = cart.reduce((acc, item) => {
        return acc + item.quantity;
    }, 0);
    const wishItems = wishlist.length;
    return (
        <>
            <header className="site-header">
                <NavLink to="/">Click & Pick shop</NavLink>
                <div className="mainLinks">
                <NavLink to="/cart"><span className="cart-count">🛒 Cart: {totalItems}</span></NavLink>
                <NavLink to="/wishlist"><span className="cart-count">❤️ Wishlist: {wishItems}</span></NavLink>
                <ThemeToggle/>
                </div>
            </header>
            <main className="page">
                <Chatbot/>
                <Outlet />
            </main>
        </>
    )
}
export default Layout;