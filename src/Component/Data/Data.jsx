import Card from "../cart/Cart";
import { useContext, useEffect } from "react";
import { DataContext } from "../Store";

function ClothsCardData() {
  const { cartData, setCartData} = useContext(DataContext);
   

  useEffect(() => {
    const productData = async () => {
        let res = await fetch(`https://dummyjson.com/products?limit=194`);
        let data = await res.json();
        setCartData(data.products);
    };
    productData();
  }, []);


  return (
    <>
      <div className=" bg-[#F8F5E9] w-full flex flex-wrap gap-[17px] p-[25px] box-border overflow-x-auto overflow-y-hidden [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden">
        {cartData.map((data) => (
          <Card key={data.id} data={data} />
        ))}
      </div>
    </>
  );
}

export default ClothsCardData;
