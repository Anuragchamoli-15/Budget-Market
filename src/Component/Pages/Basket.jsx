import style from "./style.module.css";
import { useContext, useState } from "react";
import { DataContext } from "../Store";

function Basket() {
  const {currentCartItem } = useContext(DataContext);
  console.log(currentCartItem)

   let newList = currentCartItem.filter((item,index,array)=>{
     return array.findIndex((ind)=>ind.id === item.id) === index
   })
   console.log(newList)


   const[quantity, setQuantity]= useState(0)


  return (
    <>
      <button onClick={()=>console.log("clear all")}>Clear cart</button>
      {newList.length === 0
        ? "Not Item Here"
        : newList.map((item) => (
            <div className={style.cartContainer} key={item.id}>
              <div className={style.cartImg}>
                <img src={item.images} alt="" />
                <button onClick={()=>console.log("remove")}>Remove</button>
              </div>
              <div className={style.cardTitle}>
                <h2>{item.title}</h2>
                <h3>{item.description}</h3>
              </div>
              <div className={style.cardPrce}>
                <h3>Price Rs.{item.price}</h3>
                <p>rating {item.rating.rate}</p>
                <p>{item.rating.count}</p>

                <div className="flex gap-5">
               <button className="h-8 w-8 flex items-center justify-center rounded-lg border border-gray-300 bg-white text-xl font-semibold text-gray-700 shadow-sm transition-all duration-200 hover:bg-yellow-400 hover:border-yellow-400 hover:text-black active:scale-90"onClick={() => setQuantity((pre) => pre + 1)}>+</button>
                <p>{quantity}</p>
                <button className="h-8 w-8 flex items-center justify-center rounded-lg border border-gray-300 bg-white text-xl font-semibold text-gray-700 shadow-sm transition-all duration-200 hover:bg-red-400 hover:border-red-400 hover:text-black active:scale-90"onClick={()=>setQuantity(pre=> pre-1)}>-</button>

                </div>
              </div>
            </div>
          ))}
    </>
  );
}

export default Basket;
