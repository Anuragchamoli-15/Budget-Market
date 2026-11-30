import {useContext, useState} from "react";
import style from "./Style.module.css"
import { Link, useNavigate } from "react-router-dom";
import { DataContext } from "../Store";

function Login() {

  const {setloging} = useContext(DataContext)
  const Navigate = useNavigate()

  const [logid, setlogid] = useState("");
  const [password, setpassword] = useState("");

  const [submitted, setSubmitted] = useState(false);
  const [currntloginfo, setloginfo] = useState({}); //for backend use not now


  let userinfo = {
    name: "ANURAG",
    password: "151515",
  };


  
  const loginghandling = (e) => {
    e.preventDefault();
    if(logid === userinfo.name && password === userinfo.password){
      setloging("loging")
      Navigate("/")
    }

    setSubmitted(true)
    setloginfo({ logid, password }); // for backend use not now
  };
  

  return (
    <>
    <form onSubmit={loginghandling}
    className={style.loginForm}>
      <input
        type="text"
        name=""
        id=""
        placeholder="enter your email/username/Phone number"
        onChange={(e)=>setlogid(e.target.value.trim().toUpperCase())}
        className={style.logInp}
      />
      <input
        type="password"
        name="password"
        id="password"
        placeholder="enter your Password"
        onChange={(e)=>setpassword(e.target.value)}
        className={style.logInp}

      />
      <p className={style.logErroInfo}>
        { submitted === true &&
        logid !== "" &&
          password !== "" &&
          ( userinfo.name !== logid || userinfo.password !== password) &&
          "user not found"} 
      </p>
      <button className={style.logBtn}>Login </button>
      <p>don't have a account <Link to="/BudgetMarket/registerPage">Sing up</Link></p>
    </form>

      </>
  );
}

export default Login;
