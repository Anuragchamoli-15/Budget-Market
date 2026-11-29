import style from "./HeaderFooter.module.css";
import { Link } from "react-router-dom";
import logo from "../../assets/Budget Market.png"

function Header() {
  return (
   <header className={style.header} > 
  <div className={style.head}>
    <nav>
      <div className="flex justify-center items-center">
        <div className="w-30 h-15">
          <img src={logo} alt="" className="h-full " />
        </div>
        <h1 className="text-amber-200 text-1xl font-bold">BUDGET MARKET</h1>
      </div>

      <div className={style.headSearch}>
        <label htmlFor="searchBar">Search</label>
        <input type="text" id="searchBar" />
      </div>


      <div className={style.headLinks}>
        <Link to="/">Home</Link>
        <Link to="basket">Basket</Link>
        <Link to ="wishList">WishList</Link>
        <Link to ="profile">Profile</Link>
      </div>
    </nav>
  </div>
</header>
  );
}

export default Header;
