import style from "./Cards.module.css";

import { useContext } from "react";
import { DataContext } from "../Store";
import { Link } from "react-router-dom";

function Card({ data }) {
  const { additme, item, dispatch, setSingleItem,apidata } = useContext(DataContext);

  const handleclick = () => {
    let newData = [...currntItem, data];
    setItem(newData);
  };

  return (
    <>
      {data.category !== "electronics" && data.category !== "jewelery" && (
        <Link
          to={"cartHomePage"}
          onClick={() => setSingleItem(data)}
          className={style.card}
        >
          <div className={style.cardImg}>
            <img src={data.thumbnail} alt="" />
          </div>
          <div className={style.cardTitle}>
            <button className={style.addcartBtn} onClick={handleclick}>
              Add
            </button>
            <h2>{data.title}</h2>
            <p>{data.brand}</p>
          </div>
          <div className={style.cardPrce}>
            <h3>{data.price}</h3>
            <p>{data.rating}</p>
          </div>
          <p>{data.availabilityStatus}</p>
        </Link>
      )}
    </>
  );
}

export default Card;
