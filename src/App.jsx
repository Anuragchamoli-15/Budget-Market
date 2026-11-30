import { useContext } from "react";
import { DataContext } from "./Component/Store.jsx";
import { Outlet } from "react-router-dom";
import "./App.css";

import Login from "./Component/Ragistretion-Login/Login";
import Header from "./Component/Header&Footer/Header";
import Footer from "./Component/Header&Footer/Footer";


function App() {
  const { loging } = useContext(DataContext);
  return (
    <>
      {loging === "loging" ? <Header /> : null}
      {loging === "loging" ? <Outlet /> : <Login></Login>}
      {loging === "loging" ? <Footer /> : null}
    </>
  );
}

export default App;
