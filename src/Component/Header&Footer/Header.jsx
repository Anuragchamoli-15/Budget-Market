import style from "./HeaderFooter.module.css";
import { Link } from "react-router-dom";
import logo from "../../assets/Budget Market.png"

function Header() {
  return (
 <header className="sticky top-0 z-[1000]  py-[15px] bg-[#F8F5E9]" >
  <div className="w-[90%] mx-auto px-6 bg-[#243447] border border-[#3B4B5D] rounded-[14px]">
    <nav className="flex items-center justify-between gap-[30px]">

      <div className="flex justify-center items-center shrink-0">
        <div className="w-30 h-15">
          <img src={logo} alt="Budget Market" className="h-full" />
        </div>
        <h1 className="text-[#F0D77A] text-xl font-bold whitespace-nowrap">
          B.M.
        </h1>
      </div>

      <div className="flex items-center gap-[10px]">
        <label htmlFor="searchBar" className="text-[#F0D77A] text-lg">
          Search
        </label>
        <input
          type="text"
          id="searchBar"
          placeholder="Search your item"
          className="w-[450px] h-9 px-3 bg-[#1B2938] text-white border border-[#526477] rounded-lg outline-none focus:border-[#F0D77A] focus:shadow-[0_0_8px_rgba(240,215,122,0.25)]"
        />
      </div>

      <div className="flex items-center gap-[25px]">
        <Link to="/" className="relative text-[#F0D77A] text-lg font-medium transition-all duration-300 hover:font-bold after:content-[''] after:absolute after:left-0 after:-bottom-[6px] after:w-0 after:h-[2px] after:bg-[#F0D77A] after:transition-all after:duration-300 hover:after:w-full">
          Home
        </Link>
        <Link to="basket" className="relative text-[#F0D77A] text-lg font-medium transition-all duration-300 hover:font-bold after:content-[''] after:absolute after:left-0 after:-bottom-[6px] after:w-0 after:h-[2px] after:bg-[#F0D77A] after:transition-all after:duration-300 hover:after:w-full">
          Basket
        </Link>
        <Link to="wishList" className="relative text-[#F0D77A] text-lg font-medium transition-all duration-300 hover:font-bold after:content-[''] after:absolute after:left-0 after:-bottom-[6px] after:w-0 after:h-[2px] after:bg-[#F0D77A] after:transition-all after:duration-300 hover:after:w-full">
          WishList
        </Link>
        <Link to="profile" className="relative text-[#F0D77A] text-lg font-medium transition-all duration-300 hover:font-bold after:content-[''] after:absolute after:left-0 after:-bottom-[6px] after:w-0 after:h-[2px] after:bg-[#F0D77A] after:transition-all after:duration-300 hover:after:w-full">
          Profile
        </Link>
      </div>

    </nav>
  </div>
</header>
  );
}

export default Header;
