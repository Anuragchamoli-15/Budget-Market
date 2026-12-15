import { useContext, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { DataContext } from "../Store";
import action from "../../assets/shopping.avif";
import cart from "../../assets/cart2.png"

function Login() {
  const { setloging } = useContext(DataContext);
  const navigate = useNavigate();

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
    if (logid === userinfo.name && password === userinfo.password) {
      setloging("loging");
      navigate("/");
    }

    setSubmitted(true);
    setloginfo({ logid, password }); // for backend use not now
  };
  const handleExplor = ()=>{
    //  console.log("Button Clicked");
  navigate("/");
      setloging("loging");

  // console.log("Navigation Executed");
  }

  return (
    <>
      <div className="flex min-h-screen relative bg-black overflow-hidden">

        <div className="w-30 h-30 absolute   right-125 top-38 rotate-15">
           <img src={cart} alt="Cart" className="w-full h-full object-contain" />
        </div>
        {/* Left Side - Background Image */}
        <div
          className="relative h-screen w-[900px] bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: `url(${action})` }}>
          {/* Image Overlay */}
          <div className="absolute inset-0 bg-black/40"></div> 

          {/* Center Heading */}
          <div className="absolute right-[-600px] inset-0 flex flex-col items-center justify-center text-center z-10">
            <h1 className="text-7xl font-extrabold text-yellow-400 drop-shadow-lg">
             शुक्र Baazar
            </h1>

            <p className="text-xl font-semibold text-white mt-4">
              Raste ka maal saste me
            </p>

            <div className="mt-10">
              <p className="text-lg font-medium text-white mb-4">
               Aao or loot loooooo....
              </p>

              <button
              type="button"
                 onClick={handleExplor}
                className="inline-block bg-yellow-400 text-black font-bold px-8 py-3 rounded-lg hover:bg-white transition-all duration-300"
              >
               अभी लूटो
              </button>
            </div>
          </div>
        </div>

        {/* Right Side - Form Background */}
        <div className="w-[200px] absolute right-70  ">
        <div className="relative h-screen flex items-center justify-center overflow-hidden bg-yellow-400 max-[1180px]:hidden">
          {/* Half Yellow Background */}
          <div className="absolute inset-0 bg-black/40"></div>
        </div>
        </div>
        <div className="w-[140px] absolute right-1">
          <div className="h-screen flex items-center justify-center overflow-hidden bg-yellow-400">
            <div className="absolute inset-0 bg-black/40"></div>
          </div>
        </div>
      </div>
    </>
  );
}

export default Login;
