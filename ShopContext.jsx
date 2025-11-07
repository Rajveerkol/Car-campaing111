import { createContext } from "react";
import { accessories } from "../assets/assets";

export const ShopContext = createContext();

const ShopContextProvider = (props) => {
    const value = { accessories }; 

    return (
        <ShopContext.Provider value={value}>
            {props.children}
        </ShopContext.Provider>
    );
};

export default ShopContextProvider;