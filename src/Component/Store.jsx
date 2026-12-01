import { createContext, useState } from "react";

export const DataContext = createContext();

function DataProvider({ children }) {
  const [loging, setloging] = useState("notloging"); //for loging print home page or loging page
  const [log, setlog] = useState("log");
  const [dropdownValue, setdropdownValue] = useState("all"); // For category --Dropdown File
  const [currentCartItem, setCartItem] = useState([]);
  const [currentWishListItem, setWishListItem] = useState([])
  const [singleItem, setSingleItem] = useState([]); // For single product home page
  const [cartData, setCartData] = useState([]); // Cart data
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
    setWishListItem
  };

  return <DataContext.Provider value={values}>{children}</DataContext.Provider>;
}

export default DataProvider;
