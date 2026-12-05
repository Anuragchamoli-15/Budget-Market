import Card from "../cart/Cart";
import { useContext, useEffect } from "react";
import { DataContext } from "../Store";

function ClothsCardData() {
  const { cartData, setCartData, dropdownValue } = useContext(DataContext);
  // console.log(dropdownValue);

  const categoriData = {
    men: [
      "mens-shirts",
      "mens-shoes",
      "mens-watches",
      "fragrances",
      "sunglasses",
    ],
    women: [
      "womens-bags",
      "womens-dresses",
      "womens-jewellery",
      "womens-shoes",
      "womens-watches",
      "skin-care",
      "beauty",
      "fragrances",
      "tops",
    ],
    grocary: ["groceries", "kitchen-accessories"],
    electronic: ["laptops", "mobile-accessories", "smartphones"],
    homedecore: ["home-decoration", "furniture", "tablets"],
    toys: ["sunglasses", "motorcycle", "sports-accessories", "vehicle"],
  };

  useEffect(() => {
    const productData = async () => {
      if (dropdownValue === "all") {
        let res = await fetch(`https://dummyjson.com/products?limit=10`);
        let data = await res.json();

        let updateProduct = data.products.map((product) => ({
          ...product,
          size: ["S", "M", "L", "XL"],
          color: ["Red", "Black", "Blue", "White"],
        }));
        setCartData(updateProduct);
        return;
      }
      const categories = categoriData[dropdownValue] || [];
      let res = await Promise.all(
        categories.map((cat) =>
          fetch(`https://dummyjson.com/products/category/${cat}?limit=194`),
        ),
      );
      let data = await Promise.all(res.map((item) => item.json()));
      let finalData = data.flatMap((item) => item.products);
      let updateFinalData = finalData.map((item) => {
        let sizes = [];
        let colors = ["Red", "Black", "Blue", "White"];

        if (item.category === "mens-shirts") {
          sizes = ["S", "M", "L", "XL"];
        } else if (item.category === "mens-shoes") {
          sizes = ["6", "7", "8", "9", "10"];
        } else if (item.category === "tops") {
          sizes = ["S", "M", "L", "XL"];
        }

        return {
          ...item,
          size: sizes,
          color: colors,
        };
      });

      setCartData(updateFinalData);
    };
    productData();
  }, [dropdownValue]);

  console.log(cartData);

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
