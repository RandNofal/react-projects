import { createContext, useReducer , useEffect} from "react";
import wishlistReducer from "./wishlistReducer";

export const WishlistContext = createContext(null);
function loadWishlist(){
    try{
    return JSON.parse(localStorage.getItem("wishlist")) || [];
    }
    catch(err){
        return [];
    }
}
export function WishlistProvider ({children}){
    const [wishlist, dispatch] = useReducer(wishlistReducer, [], loadWishlist);
    useEffect(() => {
            localStorage.setItem("wishlist", JSON.stringify(wishlist));
        }, [wishlist]);
    return(
        <WishlistContext.Provider value={{wishlist,dispatch}}>
            {children} 
        </WishlistContext.Provider>
    );

}