import "./App.css";
import Login from "./Component/Ragistretion-Login/Login.jsx";
import { useReducer, useState } from "react";
import { Outlet } from "react-router-dom";
import Header from "./Component/Header&Footer/Header";
import Footer from "./Component/Header&Footer/Footer";
import { DataContext } from "./Component/Store.jsx";
import additme from "./Component/Redu.jsx";

function App() {
  const [log, setlog] = useState("log");
  const [data, dispatch] = useReducer(additme , [])
  const [apidata, setapidata] = useState("all")
  console.log(apidata)


  const [currntItem, setItem] =useState([])
  const [singleItem, setSingleItem] = useState([])
  const [currntData, setData,] = useState([]);
  let name = "anurag"

  return (<>
   <DataContext.Provider value={{name,setItem,additme,currntItem,data, dispatch,singleItem, setSingleItem,currntData, setData,apidata, setapidata}}>
      {log === "log" ? <Header></Header> : null}
      {log === "log" ? <Outlet></Outlet> : <Login setlog={setlog}></Login>}
      {log === "log" ? <Footer></Footer> : null}
     </DataContext.Provider>
    </>
  );
}

export default App;
