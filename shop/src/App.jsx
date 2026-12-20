
import { Route, Routes } from "react-router-dom";
import ProductList from "./pages/ProductList";
import NotFound from "./pages/NotFound";
import ProductDetail from "./pages/ProductDetail";
import Layout from "./components/Layout";
import Cart from "./pages/Cart";
import Checkout from "./pages/Checkout";
import Confirmation from "./pages/Confirmation";
import Wishlist from "./pages/wishlist";
function App() { 
  return (
    <div>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<ProductList/>}></Route>
          <Route path="/products/:id" element={<ProductDetail/>}></Route>
          <Route path="/cart" element={<Cart />} />
          <Route path="/checkout" element={<Checkout />} />
          <Route path="/confirmation" element={<Confirmation />} />
          <Route path="/wishlist" element={<Wishlist/>}/>
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </div>
  )
}

export default App
