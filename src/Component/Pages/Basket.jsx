import { useContext, useEffect, useState } from "react";
import { DataContext } from "../Store";
import { Link } from "react-router-dom";

function Basket() {
  const { currentCartItem, setCartItem, grandTotal, setGrandTotal } = useContext(DataContext);
  console.log(currentCartItem);
  let newList = currentCartItem;

  console.log(currentCartItem.id);

  const handleIncreseBtn = (id, size) => {
    console.log("inc")

    if (size) {
      setCartItem((currentCartItem) =>
        currentCartItem.map((i) =>
          i.id === id && i.size === size
            ? { ...i, quantity: Math.min(i.quantity + 1,10)   }
            : i,
        ),
      );
    } else {
      setCartItem((currentCartItem) =>
        currentCartItem.map((i) =>
          i.id === id ? { ...i, quantity: Math.min(i.quantity + 1,10) } : i,
        ),
      );
    }
  };

  const handelDecresBtn = (id ,size)=>{
    console.log("dec")

     if(size){
      setCartItem(currentCartItem=> currentCartItem.map(i => 
        i.id === id &&  i.size === size ? {...i, quantity: Math.max(i.quantity - 1,1)}: i
      ))
     }else{
      setCartItem(currentCartItem=> currentCartItem.map(i => 
        i.id === id  ? {...i, quantity: Math.max(i.quantity - 1,1) }: i
      ))
     }
    
  }

  const handleRemoveBtn = (id, size) => {
    if (size) {
      setCartItem((currentCartItem) =>
        currentCartItem.filter((i) => !(i.id === id && i.size === size)),
      );
    } else {
      setCartItem((currentCartItem) =>
        currentCartItem.filter((i) => i.id !== id),
      );
    }
  };

  
 
  
  let totalPro = currentCartItem.map(i => i.quantity * i.price)
  setGrandTotal( totalPro?.reduce((sum,currn)=> sum + currn,0)||0)
 


  return (
    <>
      {currentCartItem.length === 0 ? (
        <h1 className="text-center text-2xl font-bold text-gray-500 mt-20 flex items-center justify-center min-h-[50vh]">
          Not Item Here for Shopping
        </h1>
      ) : (
        newList.map((item) => (
          <div
            className="relative flex items-center gap-6 p-5 mb-5 mt-5 rounded-xl border border-yellow-100 bg-black shadow-sm hover:shadow-md transition-all duration-300"
            key={item.id}
          >
            {/* Remove Button */}
            <button
              onClick={() => handleRemoveBtn(item.id, item.size)}
              className="absolute top-3 right-3 h-7 w-7 rounded-full bg-white text-black font-bold hover:bg-red-500 hover:text-white transition-all"
            >
              ×
            </button>

            {/* Product Image */}
            <div className="w-[130px] h-[140px] shrink-0 flex items-center justify-center bg-gray-50 rounded-lg p-3">
              <img
                src={item.images[0]}
                alt={item.title}
                className="w-full h-full object-contain"
              />
            </div>

            {/* Product Details */}
            <div className="flex-1 min-w-0">
              <h2 className="text-lg font-bold text-yellow-400 line-clamp-1">
                {item.title}
              </h2>

              <h3 className="text-sm font-semibold text-gray-500 mt-1">
                {item.brand}
              </h3>

              <p className="text-[20px] text-green-600 mt-2">{item.size}</p>
            </div>

            {/* Price & Quantity */}
            <div className="flex flex-col items-center gap-4 min-w-[140px] pt-5">
              <h3 className="text-xl font-bold text-yellow-500">
                Rs. {Math.ceil(item.price)}
              </h3>

              {/* Rating */}

              {/* Quantity */}
              <div className="flex items-center gap-3">
                <button
                  className="h-7 w-7 flex items-center justify-center rounded-md bg-gray-100 text-black font-bold hover:bg-yellow-400 transition-all"
                  onClick={() => handleIncreseBtn(item.id, item.size)}
                >
                  +
                </button>

                <p className="text-sm font-bold text-white">{item.quantity}</p>

                <button
                  className="h-7 w-7 flex items-center justify-center rounded-md bg-gray-100 text-black font-bold hover:bg-yellow-400 transition-all"
                  onClick={() => handelDecresBtn(item.id, item.size)}
                >
                  -
                </button>
              </div>
              <h3 className="text-[15px] font-bold text-yellow-500">
                Total  {Math.ceil(item.price * item.quantity)}
              </h3>

              {/* Buy Now */}
            </div>
          </div>
        ))
      )}

{newList.length > 0 && (
      <div className=" flex justify-end items-end mr-10  ">
        <p className=" text-black text-[20px] font-bold p-3 bg-yellow-400 rounded-2xl border border-black">
          Grand Total: {Math.ceil(grandTotal)}
        </p>
      </div>

)}

      <div className=" flex justify-center items-center gap-15">
      {newList.length > 0 && (
        <button
          onClick={() => newList.length > 0 && setCartItem([])}
          className="px-5 py-2 rounded-lg bg-black text-yellow-400 font-semibold text-sm border border-yellow-400 shadow-sm transition-all duration-300 hover:bg-yellow-400 hover:text-black active:scale-95"
        >
          Clear Cart
        </button>
      )}

{newList.length > 0 && (

              <Link
                to = "/orderSummery"
                className="w-[100px] bg-yellow-400 text-black font-bold text-sm py-2 px-4 rounded-lg hover:bg-white hover:text-black transition-all duration-300 active:scale-95"
                onClick={() => console.log("Buy Now")}
              >
                Buy Now
              </Link>
)}
      </div>
    </>
  );
}

export default Basket;
