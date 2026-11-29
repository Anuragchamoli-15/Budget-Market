import Card from "./TrandingDeal-2";
import style from "./Cards.module.css";
import { useContext, useEffect, useState,} from "react";
import { DataContext } from "../Store";


function ClothsCardData() {
     
  const {setData,currntData} = useContext(DataContext)
  // const sizes = [s,m,l,xl,xxl]
  // const [pro,setpro] = useState("")

  // useEffect(() => {
  //   fetch("https://fakestoreapi.com/products")
  //     .then((res) => res.json())
  //     .then((data) => setData(data));
  // }, []);

  useEffect(()=>{
    let URL = 'https://dummyjson.com/products?limit=194'
    const productData = async ()=>{
        let res = await fetch(URL)
        let data = await res.json()
        // console.log(data.products)
        setData(data.products)
      }
    productData()
    // console.log(pro)
  },[])

 
  console.log(currntData);
  console.log(currntData.category);


  return (
    <>
      <div className={style.boxContainer}>
        {currntData.map((data) => (
          <Card key={data.id} data={data} />
        ))}
        
      </div>
    </>
  );
}

export default ClothsCardData;
