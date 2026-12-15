import { useContext, useEffect } from "react";
import { DataContext } from "../Store";
import { Link } from "react-router-dom";
import { useState } from "react";
import { useParams } from "react-router-dom";

function cartHomePage() {
  const [selectedSize, setSelectedSize] = useState("");
  let size = ["S", "M", "L", "XL", "XXL"];

  const { singleItem, cartData, setSingleItem, currentCartItem, setCartItem } =
    useContext(DataContext);
  console.log(selectedSize);

   
 
const handleAddToCartBtnA = (id, size) => {

  const item = cartData.find(i => i.id === id);
  if (!item) return;

  const hasSize = item.tags?.includes("clothing");
  if (hasSize && !size){
    alert("plese select size")
    return;

  } 

  setCartItem(currentCartItem => {
    const existing = currentCartItem.find(i =>
      i.id === id && (!hasSize || i.size === size)
    );

    if (existing) {

      return currentCartItem.map(i =>
        i.id === id && (!hasSize || i.size === size)
          ? { ...i, quantity: (i.quantity || 0) + 1 }
          : i
      );

    } else {

      return [
        ...currentCartItem,
        {
          ...item,
          ...(hasSize && { size: size }),
          quantity: 1
        }
      ];

    }

  });
};
  const { id } = useParams();

  useEffect(() => {
    const product = cartData.find((item) => item.id === Number(id));
    if (product) {
      setSingleItem(product);
    }
    console.log(product);
  }, [id, cartData]);

  if (!singleItem || !singleItem.images) {
    return <h2>Loading product...</h2>;
  }
  return (
    <>
      <div className="min-h-screen w-full bg-white px-4 py-10 sm:px-8 md:px-12 border-b border-black ">
        <div className="mx-auto flex max-w-7xl flex-col items-center gap-10 md:flex-row md:gap-14">
          {/* LEFT SIDE - PRODUCT IMAGE */}
          <div className="flex w-full items-center justify-center rounded-2xl border-2 border-yellow-400 bg-white p-8 sm:p-12 md:sticky md:top-10 md:h-[550px] md:w-1/2 ">
            <img
              src={singleItem.images[0]}
              alt={singleItem.title}
              className="h-[350px] w-full object-contain md:h-full"
            />
          </div>

          {/* RIGHT SIDE - PRODUCT DETAILS */}
          <div className="w-full md:w-1/2">
            <span className="mb-5 inline-block rounded-full bg-yellow-400 px-5 py-2 text-sm font-bold text-black">
              PRODUCT DETAILS
            </span>
            <h1 className="mb-5 text-3xl font-extrabold leading-tight text-black md:text-4xl">
              {singleItem.title}
            </h1>
            <p className="text-black font-bold text-[20px]">
              {singleItem.brand}
            </p>
            <p className="mb-7 text-base leading-7 text-gray-600">
              {singleItem.description}
            </p>
            {/* RATING */}
            <div className="mb-7 flex flex-wrap items-center gap-3">
              6
              <div className="flex text-2xl">
                {[1, 2, 3, 4, 5].map((star) => (
                  <span
                    key={star}
                    className={
                      star <= Math.round(singleItem.rating)
                        ? "text-yellow-400"
                        : "text-gray-300"
                    }
                  >
                    ★
                  </span>
                ))}
              </div>
              <span className="text-sm font-semibold text-gray-500">
                {singleItem.rating}
              </span>
            </div>

            <div className="flex flex-wrap gap-3 mt-4">
              {singleItem.tags.includes("clothing")
                ? size.map((item) => (
                    <button
                      key={item}
                      onClick={() => setSelectedSize(item)}
                      className={`w-11 h-11 border rounded-lg font-semibold transition-all duration-200 cursor-pointer
            ${
              selectedSize === item
                ? "bg-[#243447] text-[#F0D77A] border-[#243447] shadow-md"
                : "bg-white text-black border-gray-400 hover:border-[#243447]"
            }`}
                    >
                      {item}
                    </button>
                  ))
                : null}
            </div>

            {/* PRICE */}
            <div className="mb-8 border-y border-gray-200 py-6">
              <p className="mb-2 text-sm font-bold tracking-wider text-gray-500">
                PRICE
              </p>

              <h2 className="text-4xl font-extrabold text-black">
                ₹{Math.ceil(singleItem.price * 1)}
              </h2>
            </div>
            {/* BUTTONS */}
            <div className="flex flex-wrap gap-4">
              <button
                onClick={() => handleAddToCartBtnA(singleItem.id, selectedSize)}
                className="rounded-lg bg-yellow-400 px-8 py-3 font-bold text-black transition duration-300 hover:bg-yellow-500"
              >
                Add to cart
              </button>

              <button className="rounded-lg border-2 border-black bg-black px-8 py-3 font-bold text-white transition duration-300 hover:bg-white hover:text-black">
                Buy Now
              </button>
            </div>
            {/* EXTRA DETAILS */}
            <div className="mt-10 space-y-5 border-t border-gray-200 pt-7">
              <p className="flex items-center gap-3 text-sm font-medium text-black">
                🚚 Free Delivery Available -- {singleItem.shippingInformation}
              </p>

              <p className="flex items-center gap-3 text-sm font-medium text-black">
                🔒 Secure Payment
              </p>

              <p className="flex items-center gap-3 text-sm font-medium text-black">
                ↩️ Return Policy: {singleItem.returnPolicy}
              </p>

              <p className="flex items-center gap-3 text-sm font-medium text-black">
                Warranty: {singleItem.warrantyInformation}
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="flex flex-wrap justify-center gap-5 px-5 py-8 bg-yellow-50">
        {cartData.map((data) => (
          <Link
            key={data.id}
            to={`/cartHomePage${data.id}`}
            // onClick={() => setSingleItem(data)}
            className="group w-[180px] overflow-hidden rounded-xl border border-gray-200 bg-white p-7 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-yellow-400 hover:shadow-lg sm:w-[190px] md:w-[200px] lg:w-[250px]"
          >
            {/* PRODUCT IMAGE */}
            <div className="flex h-[170px] items-center justify-center rounded-lg bg-gray-50 p-3">
              <img
                src={data.images[0]}
                alt={data.title}
                className="h-full w-full object-contain transition duration-300 group-hover:scale-105"
              />
            </div>

            {/* PRODUCT DETAILS */}
            <div className="">
              <button className="mb-2 rounded-md bg-yellow-400 px-3 py-1 text-xs font-bold text-black transition hover:bg-yellow-500">
                Add
              </button>

              <h2 className="line-clamp-2 min-h-[40px] text-sm font-bold text-black">
                {data.title}
              </h2>
            </div>

            {/* PRICE AND RATING */}
            <div className="mt-3 flex items-center justify-between border-t border-gray-100 ">
              <h3 className="text-base font-extrabold text-black ">
                ${data.price}
              </h3>

              <p className="rounded-md bg-yellow-100 px-2 py-1 text-xs font-bold text-black">
                ★ {data.rating.rate}
              </p>
            </div>
          </Link>
        ))}
      </div>
    </>
  );
}

export default cartHomePage;
