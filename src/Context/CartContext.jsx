import { createContext, useContext, useReducer } from "react";
import { cartReducer, initialState } from "./Reducers/CartReducer";

const CartContext = createContext();

export const CartProvider = ({ children }) => {
    const [state, dispatch] = useReducer(cartReducer, initialState);

    const totalItems = state.items.reduce((acc, item) => acc + item.quantity, 0);

    return <CartContext.Provider value={{
        state,
        dispatch,
        totalItems
    }}>{children}</CartContext.Provider>
};

export const useCart = () => {
    const context = useContext(CartContext);
    if (!context) throw new Error("useCart must be used within a CartProvider");
    return context;
};

