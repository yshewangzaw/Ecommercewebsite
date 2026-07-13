import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import App from "./App.jsx";
import "./index.css";
import CartProvider from "./context/CartContext.jsx";
import OrderProvider from "./context/OrderContext";
import AuthProvider from "./context/AuthContext.jsx";
import WishlistProvider from "./context/WishlistContext.jsx";
import ReviewProvider from "./context/ReviewContext.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <AuthProvider>
      <CartProvider>
        <WishlistProvider>
          <OrderProvider>
            <ReviewProvider>
              <BrowserRouter>
                <App />
              </BrowserRouter>
            </ReviewProvider>
          </OrderProvider>
        </WishlistProvider>
      </CartProvider>
    </AuthProvider>
  </StrictMode>,
);
