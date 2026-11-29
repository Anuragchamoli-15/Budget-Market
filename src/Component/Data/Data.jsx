import Card from "../cart/Cart";
import { useContext, useEffect, useState } from "react";
import { DataContext } from "../Store";

function ClothsCardData() {
  const {currntData,setData,apidata} = useContext(DataContext);
  console.log(apidata)

  const categoriData = {
    men:["mens-shirts","mens-shoes","mens-watches","fragrances","sunglasses"],
    women:["womens-bags","womens-dresses","womens-jewellery","womens-shoes","womens-watches","skin-care","beauty","fragrances",,"tops"],
    grocary:["groceries", "kitchen-accessories",],
    electronic:["laptops","mobile-accessories","smartphones",],
    homedecore:["home-decoration", "furniture","tablets",],
    toys:["sunglasses", "motorcycle","sports-accessories","vehicle",]
  }
  
  useEffect(() => {
      const productData = async () => {

        if(apidata === "all"){
          let res = await fetch(`https://dummyjson.com/products?limit=194`);
          let data = await res.json();
          setData(data.products);
          return
        } 
        const categories = categoriData[apidata] || []  
        let res = await Promise.all(categories.map(cat=> fetch(`https://dummyjson.com/products/category/${cat}?limit=194`)))
        let data = await Promise.all(res.map(item=>item.json()))
        setData(data.flatMap(item=>item.products))
      };
      productData();
      
  }, [apidata]);

  console.log(currntData);
  // console.log(currntData.products);

  return (
    <>
      <div className=" bg-[#F8F5E9] w-full flex flex-wrap gap-[17px] p-[25px] box-border overflow-x-auto overflow-y-hidden [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden">
        {currntData.map((data) => (
          <Card key={data.id} data={data} />
        ))}
      </div>
    </>
  );
}

export default ClothsCardData;
