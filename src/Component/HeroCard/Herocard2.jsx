import boat from "../../assets/boat.jpg";
import bodyProduct from "../../assets/bodyProduct.jpg";
import kurtis from "../../assets/kurtis.jpg";
import Phone from "../../assets/Phone.jpg";
import shoes from "../../assets/shoes.jpg";
import toys from "../../assets/toys.jpg";
import winter from "../../assets/winter.png";

function Herocard2() {
  return (
    <div className="flex flex-row gap-5 overflow-x-auto overflow-y-hidden mt-11 pb-4 ml-5 scrollbar-none ">

      {/* Boat */}
      <div
        className="flex-[0_0_320px] h-[500px] bg-cover bg-center rounded-xl border border-black relative overflow-hidden"
        style={{ backgroundImage: `url(${boat})` }}
      >
        <div className="absolute inset-0 bg-black/40 z-0"></div>

        <div className="mt-6 ml-4 relative z-10">
          <h1 className="text-yellow-400 font-bold text-3xl">boAt</h1>
          <p className="text-yellow-400 text-sm mt-1">Headphones | Earbuds | Speakers</p>
        </div>

        <div className="mt-24 ml-4 relative z-10">
          <p className="text-yellow-400 text-2xl">Unbelievable Deals</p>
          <h2 className="text-5xl text-yellow-400 font-extrabold mt-1">UP TO</h2>
          <h2 className="text-6xl text-yellow-400 font-extrabold">40% OFF</h2>
          <p className="text-yellow-400 font-semibold mt-3">Feel Every Beat!</p>
        </div>
      </div>

      {/* Body Products */}
      <div
        className="flex-[0_0_320px] h-[500px] bg-cover bg-center rounded-xl border border-black relative overflow-hidden"
        style={{ backgroundImage: `url(${bodyProduct})` }}
      >
        <div className="absolute inset-0 bg-black/40 z-0"></div>

        <div className="mt-6 ml-4 relative z-10">
          <h1 className="text-yellow-400 font-bold text-3xl">Beauty & Care</h1>
          <p className="text-yellow-400 text-sm mt-1">Skin Care | Hair Care</p>
        </div>
      </div>

      {/* Kurtis */}
      <div
        className="flex-[0_0_320px] h-[500px] bg-cover bg-center rounded-xl border border-black relative overflow-hidden"
        style={{ backgroundImage: `url(${kurtis})` }}
      >
        <div className="absolute inset-0 bg-black/40 z-0"></div>

        <div className="mt-35 ml-4 relative z-10">
          <h2 className="text-5xl text-yellow-400 font-extrabold mt-2">UP TO</h2>
          <h2 className="text-6xl text-yellow-400 font-extrabold">60% OFF</h2>
          <p className="text-yellow-400 font-semibold mt-3">Style Meets Tradition!</p>
        </div>
      </div>

      {/* Phones */}
      <div
        className="flex-[0_0_320px] h-[500px] bg-cover bg-center rounded-xl border border-black relative overflow-hidden"
        style={{ backgroundImage: `url(${Phone})` }}
      >
        <div className="absolute inset-0 bg-black/40 z-0"></div>

        <div className="ml-4 relative z-10">
          <h1 className="text-yellow-400 font-bold text-3xl">Smartphones</h1>
          <p className="text-yellow-400 text-sm">5G Phones</p>
        </div>

        <div className="mt-24 ml-4 relative z-10">
          <h2 className="text-5xl text-yellow-400 font-extrabold mt-2">UP TO</h2>
          <h2 className="text-6xl text-yellow-400 font-extrabold">30% OFF</h2>
          <p className="text-yellow-400 font-semibold mt-3">Smart Deals, Smart Life!</p>
        </div>
      </div>

      {/* Shoes */}
      <div
        className="flex-[0_0_320px] h-[500px] bg-cover bg-center rounded-xl border border-black relative overflow-hidden"
        style={{ backgroundImage: `url(${shoes})` }}
      >
        <div className="absolute inset-0 bg-black/40 z-0"></div>

        <div className="mt-6 ml-4 relative z-10">
          <h1 className="text-white font-bold text-3xl">Footwear</h1>
          <p className="text-white text-sm mt-1">Sneakers | Sports | Casual Shoes</p>
        </div>

        <div className="mt-24 ml-4 relative z-10">
          <p className="text-white text-2xl">Walk With Confidence</p>
          <h2 className="text-5xl text-white font-extrabold mt-2">UP TO</h2>
          <h2 className="text-6xl text-white font-extrabold">50% OFF</h2>
          <p className="text-white font-semibold mt-3">Step Into Style!</p>
        </div>
      </div>

      {/* Toys */}
      <div
        className="flex-[0_0_320px] h-[500px] bg-cover bg-center rounded-xl border border-black relative overflow-hidden"
        style={{ backgroundImage: `url(${toys})` }}
      >
        <div className="absolute inset-0 bg-black/40 z-0"></div>

        <div className="mt-6 ml-4 relative z-10">
          <h1 className="text-yellow-400 font-bold text-3xl">Toys & Games</h1>
          <p className="text-yellow-400 text-sm mt-1">Kids Toys | Learning Games</p>
        </div>
 
      </div>

      {/* Winter */}
      <div
        className="flex-[0_0_320px] h-[500px] bg-cover bg-center rounded-xl border border-black relative"
        style={{ backgroundImage: `url(${winter})` }}
      >
        <div className="absolute inset-0 bg-black/40 z-0"></div>

        
      </div>

    </div>
  );
}

export default Herocard2;