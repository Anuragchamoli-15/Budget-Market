import { useContext, useState } from "react";
import { DataContext } from "../Store";

function Basket() {
  const { currentCartItem,setCartItem } = useContext(DataContext);
  console.log(currentCartItem);
  console.log(typeof currentCartItem)

  let newList = currentCartItem.filter((item, index, array) => {
    return array.findIndex((ind) => ind.id === item.id) === index;
  });

  const [quantity, setQuantity] = useState(1);
  

  const handleRemoveBtn = (id) => {
    let finalList = setCartItem(currentCartItem.filter((item)=> item.id !== id ))
  };

  return (
    <>
      {newList.length === 0 ? (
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
              onClick={() =>handleRemoveBtn(item.id)}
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

              <p className="text-xs text-gray-500 mt-2 line-clamp-2">
                {item.description}
              </p>

              <p className="text-xs text-gray-600 mt-3">
                {item.warrantyInformation}
              </p>

              <p className="text-xs text-green-600 mt-2">{item.returnPolicy}</p>

              <div className="flex flex-wrap gap-2 mt-3">
                {item.tags.map((i, index) => (
                  <span
                    key={index}
                    className="text-[10px] bg-yellow-100 text-gray-800 px-2 py-1 rounded-md"
                  >
                    {i}
                  </span>
                ))}
              </div>
            </div>

            {/* Price & Quantity */}
            <div className="flex flex-col items-center gap-4 min-w-[140px] pt-5">
              <h3 className="text-xl font-bold text-yellow-500">
                Rs. {item.price}
              </h3>

              {/* Rating */}
              <div className="flex items-center gap-1">
                {[1, 2, 3, 4, 5].map((num) => (
                  <span
                    key={num}
                    className={
                      num <= Math.round(item.rating)
                        ? "text-yellow-400 text-lg"
                        : "text-gray-300 text-lg"
                    }
                  >
                    ★
                  </span>
                ))}
              </div>

              {/* Quantity */}
              <div className="flex items-center gap-3">
                <button
                  className="h-7 w-7 flex items-center justify-center rounded-md bg-gray-100 text-black font-bold hover:bg-yellow-400 transition-all"
                  onClick={ ()=> quantity > 0 && quantity < 10 && setQuantity(pre=>pre+1)}
                >
                  +
                </button>

                <p className="text-sm font-bold text-white">{quantity}</p>
                

                <button
                  className="h-7 w-7 flex items-center justify-center rounded-md bg-gray-100 text-black font-bold hover:bg-yellow-400 transition-all"
                  onClick={()=> quantity > 1 && setQuantity(pre=>pre-1)}
                >
                  -
                </button>
              </div>

              {/* Buy Now */}
              <button
                className="w-full bg-yellow-400 text-black font-bold text-sm py-2 px-4 rounded-lg hover:bg-white hover:text-black transition-all duration-300 active:scale-95"
                onClick={() => console.log("Buy Now")}
              >
                Buy Now
              </button>
            </div>
          </div>
        ))
      )}

      {newList.length > 0 && (
        <button
          onClick={()=>newList.length > 0 && setCartItem([])}
          className="px-5 py-2 rounded-lg bg-black text-yellow-400 font-semibold text-sm border border-yellow-400 shadow-sm transition-all duration-300 hover:bg-yellow-400 hover:text-black active:scale-95">
          Clear Cart
        </button>
      )}
    </>
  );
}

export default Basket;
