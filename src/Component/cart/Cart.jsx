import { useContext } from "react";
import { DataContext } from "../Store";
import { Link } from "react-router-dom";

function Card({ data }) {
  const { setSingleItem, setCartItem, currentCartItem,setWishListItem,currentWishListItem } =
    useContext(DataContext);

  const handleAddClickBth = (e) => {
    e.stopPropagation();
    e.preventDefault();
    let newData = [...currentCartItem, data];
    setCartItem(newData);
    console.log("hello add btn click");
    console.log(currentCartItem);
  };

    const handleWishListBtn = (e) => {
    e.stopPropagation();
    e.preventDefault();
    let newData = [...currentWishListItem, data];
    setWishListItem(newData);
    console.log("hello add btn click");
    console.log(currentCartItem);
  };

   
  return (
    <>
      {data.category !== "electronics" && data.category !== "jewelery" && (
        <Link
          to="/cartHomePage"
          onClick={() => setSingleItem(data)}
          className="relative flex-[0_0_280px] w-[250px] min-w-[250px] h-[400px] box-border bg-white/[0.055] border border-white/[0.12] rounded-[18px] backdrop-blur-[12px] shadow- [0_15px_35px_rgba(0,0,0,0.35),inset_0_1px_0_rgba(255,255,255,0.06)] transition-all duration-300 ease-in-out hover:-translate-y-[7px] hover:border-[#d4af37]/50 hover:shadow-[0_20px_45px_rgba(0,0,0,0.5),0_0_25px_rgba(212,175,55,0.08)]"
        >
          <div className="relative w-[280px] h-[250px] overflow-hidden bg-[#111] rounded-t-[20px] after:content-[''] after:absolute after:inset-0 after:bg-[linear-gradient(to_bottom,transparent_60%,rgba(0,0,0,0.45))] after:pointer-events-none">
            <img
              src={data.thumbnail}
              alt={data.title}
              className="block w-full h-full object-contain transition-all duration-500 ease-in-out hover:scale-[1.07] hover:brightness-105"
            />
          </div>

          <div className="bg-[#243447] rounded-b-[18px] w-[280px] h-[150px]">
            <div className="relative px-[10px] pt-[10px] pb-2">
              <button
                className="absolute top-[-236px] right-[10px] bg-[#F0D77A] text-[#243447] px-3 py-1 rounded-md font-semibold"
                onClick={handleAddClickBth}
              >
                Add
              </button>
              <button
                onClick={handleWishListBtn}
                className="h-10 w-10 flex absolute top-[-236px] left-[10px] items-center justify-center rounded-full border border-gray-300 bg-white text-xl text-gray-500 shadow-sm transition-all duration-300 hover:bg-red-500 hover:text-white hover:border-red-500 active:scale-90"
              >
                ♥
              </button>

              <h2 className="m-0 text-[#f5f1e8] text-[17px] font-semibold leading-[1.3] p-0">
                {data.title}
              </h2>

              <p className="mt-[7px] text-white/50 text-[13px] font-normal tracking-[0.5px] uppercase">
                {data.brand}
              </p>
            </div>

            <div className="flex items-center justify-between px-[10px]  pb-5">
              <h3 className="m-0 text-[#d4af37] text-[21px] font-bold">
                ₹{data.price}
              </h3>

              <p className="m-0 px-[10px] py-[6px] text-[#17130b] bg-white rounded-md text-xs font-bold shadow-[0_4px_12px_rgba(212,175,55,0.18)]">
                ⭐ {data.rating}
              </p>
            </div>
            <p className=" text-white/70 text-xs pl-[10px]">
              {data.availabilityStatus}
            </p>
          </div>
        </Link>
      )}
    </>
  );
}

export default Card;
