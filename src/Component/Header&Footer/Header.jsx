
import style from "./HeaderFooter.module.css";
import { Link } from "react-router-dom";
import logo from "../../assets/Budget Market.png";

function Header() {
  return (
    <header className="sticky top-0 z-[1000] py-3 sm:py-[15px] bg-[#F8F5E9]">
      <div className="w-[98%]  lg:w-[95%] mx-auto px-3 sm:px-6 bg-[#243447] border border-[#3B4B5D] rounded-[14px]">

        <nav className="flex flex-wrap lg:flex-nowrap items-center justify-between gap-3 sm:gap-4 py-2 h-[60px]">

          {/* Logo */}
          <div className="flex flex-col justify-center items-center shrink-0">
            {/* <div className="w-20 h-12 sm:w-30 sm:h-15">
              <img src={logo} alt="Budget Market" className="h-full w-full object-contain" />
            </div> */}

            <h1 className="text-[#F0D77A] text-lg sm:text-xl font-bold whitespace-nowrap">
                शुक्र Bazaar
            </h1>
            <p  className="text-[#F0D77A] text-[13px]">रास्ते का माल सस्ते में</p>
          </div>

          {/* Search */}
          <div className="flex items-center gap-2 order-3 lg:order-2 w-full lg:w-auto">
            <label htmlFor="searchBar" className="text-[#F0D77A] text-sm sm:text-lg shrink-0">
              Search
            </label>

            <input
              type="text"
              id="searchBar"
              placeholder="Search your item"
              className="w-full lg:w-[300px] xl:w-[450px] h-9 px-3 bg-[#1B2938] text-white border border-[#526477] rounded-lg outline-none focus:border-[#F0D77A] focus:shadow-[0_0_8px_rgba(240,215,122,0.25)]"
            />
          </div>

          {/* Navigation */}
          <div className="flex items-center justify-center gap-3 sm:gap-5 lg:gap-[25px] flex-wrap order-2 lg:order-3">

            <Link to="/" className="relative text-[#F0D77A] text-sm sm:text-lg font-medium transition-all duration-300 hover:font-bold after:content-[''] after:absolute after:left-0 after:-bottom-[6px] after:w-0 after:h-[2px] after:bg-[#F0D77A] after:transition-all after:duration-300 hover:after:w-full">
              Home
            </Link>

            <Link to="basket" className="relative text-[#F0D77A] text-sm sm:text-lg font-medium transition-all duration-300 hover:font-bold after:content-[''] after:absolute after:left-0 after:-bottom-[6px] after:w-0 after:h-[2px] after:bg-[#F0D77A] after:transition-all after:duration-300 hover:after:w-full">
              Basket
            </Link>

            <Link to="wishList" className="relative text-[#F0D77A] text-sm sm:text-lg font-medium transition-all duration-300 hover:font-bold after:content-[''] after:absolute after:left-0 after:-bottom-[6px] after:w-0 after:h-[2px] after:bg-[#F0D77A] after:transition-all after:duration-300 hover:after:w-full">
              WishList
            </Link>

            <Link to="profile" className="relative text-[#F0D77A] text-sm sm:text-lg font-medium transition-all duration-300 hover:font-bold after:content-[''] after:absolute after:left-0 after:-bottom-[6px] after:w-0 after:h-[2px] after:bg-[#F0D77A] after:transition-all after:duration-300 hover:after:w-full">
              Profile
            </Link>

          </div>

        </nav>
      </div>
    </header>
  );
}

export default Header;