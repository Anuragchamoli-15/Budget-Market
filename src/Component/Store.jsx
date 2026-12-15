import { createContext, useState } from "react";

export const DataContext = createContext();

function DataProvider({ children }) {
  const [loging, setloging] = useState("notloging"); //for loging print home page or loging page
  const [log, setlog] = useState("log");
  const [dropdownValue, setdropdownValue] = useState("all"); // For category --Dropdown File
  const [currentCartItem, setCartItem] = useState([]); //for adding basket
  const [currentWishListItem, setWishListItem] = useState([]) // wishlisht 
  const [singleItem, setSingleItem] = useState(undefined); // For single product home page
  const [cartData, setCartData] = useState([]); // Cart data
  const [grandTotal, setGrandTotal] = useState("")
  // const [selectedSize, setSelectedSize] = useState(""); /// for size

  let name = "anurag";

  const values = {
    log,
    setlog,
    dropdownValue,
    setdropdownValue,
    loging,
    setloging,
    singleItem,
    setSingleItem,
    cartData,
    setCartData,
    currentCartItem,
    setCartItem,
    name,
    currentWishListItem,
    setWishListItem,
    grandTotal,
    setGrandTotal
  };

  return <DataContext.Provider value={values}>{children}</DataContext.Provider>;
}

export default DataProvider;
