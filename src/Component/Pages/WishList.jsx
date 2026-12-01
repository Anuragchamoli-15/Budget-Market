// import style from "./style.module.css";
import { useContext } from "react";
import { DataContext } from "../Store";

function WishList() {
  const {currentWishListItem,setWishListItem} = useContext(DataContext);

  let newList = currentWishListItem.filter(
    (item, index, array) =>
      array.findIndex((ind) => ind.id === item.id) === index,
  );

  const handleRemoveBtn = (id) =>{
    setWishListItem(currentWishListItem.filter((item)=> item.id !== id))
  }
  return (
    <>
      {newList.length === 0 ? (
        <h1 className="text-center text-2xl font-bold text-gray-500 mt-20 flex items-center justify-center min-h-[50vh]">
          Your Wishlist is Empty
        </h1>
      ) : (
        <div className="max-w-5xl mx-auto p-4">
          <h1 className="text-2xl font-bold text-black mb-6 border-b-2 border-yellow-400 pb-3">
            My Wishlist ♥
          </h1>

          {newList.map((item) => (
            <div
              className="relative flex items-center gap-6 p-5 mb-5 rounded-xl border border-gray-200 bg-white shadow-sm hover:shadow-lg transition-all duration-300"
              key={item.id}
            >
              {/* Remove Button */}
              <button
                 onClick={() =>handleRemoveBtn(item.id)}
                className="absolute top-3 right-3 h-8 w-8 rounded-full bg-gray-100 text-gray-500 font-bold hover:bg-red-500 hover:text-white transition-all"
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
                <h2 className="text-lg font-bold text-gray-900 line-clamp-2">
                  {item.title}
                </h2>

                <p className="text-sm text-gray-500 mt-3 line-clamp-3">
                  {item.description}
                </p>

                <div className="flex items-center gap-1 mt-4">
                  <span className="text-yellow-400 text-xl">♥</span>
                  <span className="text-xs text-gray-500">
                    Added to your Wishlist
                  </span>
                </div>
              </div>

              {/* Price & Rating */}
              <div className="flex flex-col items-center gap-3 min-w-[140px]">
                <h3 className="text-xl font-bold text-yellow-500">
                  Rs. {item.price}
                </h3>

                <div className="flex items-center gap-1">
                  {[1, 2, 3, 4, 5].map((num) => (
                    <span
                      key={num}
                      className={
                        num <= Math.round(item.rating.rate)
                          ? "text-yellow-400"
                          : "text-gray-300"
                      }
                    >
                      ★
                    </span>
                  ))}
                </div>

                <p className="text-xs text-gray-500">
                  {item.rating.count} Reviews
                </p>

                {/* Add to Cart */}
                <button
                  onClick={() => setCartItem(...currentCartItem, newList)}
                  className="bg-yellow-400 text-black font-bold text-sm px-5 py-2 rounded-lg hover:bg-black hover:text-yellow-400 transition-all duration-300 active:scale-95"
                >
                  Add to Cart
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
      {newList.length > 0 && <button
          onClick={()=>newList.length > 0 && setWishListItem([])}
          className="px-5 py-2 rounded-lg bg-black text-yellow-400 font-semibold text-sm border border-yellow-400 shadow-sm transition-all duration-300 hover:bg-yellow-400 hover:text-black active:scale-95">
          Clear Cart
        </button>}
    </>
  );
}

export default WishList;
