import { useReducer, useEffect } from "react";
import { CartContext } from "./CartContext";
import cartReducer from "./cartReducer";
function loadCart(){
    try{
    return JSON.parse(localStorage.getItem("cart")) || [];
    }
    catch(err){
        return [];
    }
}

function CartProvider({ children }) {

    const [cart, dispatch] = useReducer(cartReducer, [],loadCart);
    useEffect(() => {
        localStorage.setItem("cart", JSON.stringify(cart));
    }, [cart]);
    return (
        <CartContext.Provider value={{ cart, dispatch }}>
            {children}
        </CartContext.Provider>
    );

}
export default CartProvider;