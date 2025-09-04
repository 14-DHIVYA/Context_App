const { createContext, useState, useContext } = require("react");

// Create Box for Cart
const CartContext = createContext();

// Provider Function to store and share to other components
export function CartProvider({children}) {
    // Global state
    const[cart,setCart] = useState([]);

    // Function to add products in cart
    function addCart(product) {
       setCart((prevCart)  => {
        const alreadyInCart = prevCart.some((item) => item.id===product.id);
        if(alreadyInCart) return prevCart
        return [...prevCart,product]
       }
    )
    }

     // Remove function

     function removeFromCart(id) {
        setCart((prevCart) => prevCart.filter((item) => item.id !== id));
    }

 return (
    <CartContext.Provider value={{cart,addCart,removeFromCart}}>
        {children}
    </CartContext.Provider>
 );
}

 export function useCart() {
    return useContext(CartContext);
 }
