import { createContext, useContext, useState } from "react"

const ProductContext = createContext();

export const ProductProvider = ({ children }) => {

    const [products, setProducts] = useState([
        { id: "594583045", productName: "Wireless Earbuds Pro", productPrice: 99.99, quantity: 1 },
        { id: "594583046", productName: "Smart Watch Elite", productPrice: 199.99, quantity: 1 },
        { id: "594583047", productName: "Premium Bluetooth Speaker", productPrice: 79.99, quantity: 1 },
        { id: "594583048", productName: "Ergonomic Laptop Stand", productPrice: 29.99, quantity: 1 },
    ]);

    return (
        <ProductContext.Provider value={{products}}>{children}</ProductContext.Provider>
    )
};

export const useProduct = () => {
    const context = useContext(ProductContext);
    if (!context) throw new Error("useProduct must be used in ProductProvider");
    return context;
}