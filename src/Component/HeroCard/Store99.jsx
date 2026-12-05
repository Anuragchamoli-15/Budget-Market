import { Link } from "react-router-dom";

function Store99() {
  return (
    <>
      <div className="flex flex-col lg:flex-row flex-wrap gap-6 lg:gap-5 w-full mt-10 px-4 lg:px-5">

        {/* Your Deal Store */}
        <div className="flex flex-col bg-black rounded-2xl w-full sm:w-[350px] lg:w-[250px] min-h-[300px] lg:h-[400px] p-3 border border-yellow-500 shadow-lg items-center justify-center mx-auto lg:mx-0">
          <h1 className="text-[22px] font-bold text-yellow-200">
            Your Deal Store Here
          </h1>
          <h3 className="text-[22px] font-bold">
            Get exclusive deals
          </h3>
          <p className="text-[22px] font-bold text-yellow-200">
            Get up to
          </p>
          <p className="text-[22px] font-bold text-red-400">
            50% OFF
          </p>
        </div>

        {/* Under 499 Store */}
        <div className="flex flex-col bg-yellow-400 rounded-2xl w-full sm:w-[350px] min-h-[400px] p-3 border border-yellow-500 shadow-lg mx-auto lg:mx-0">

          <div>
            <h1 className="text-2xl font-extrabold text-black mb-5">
              Under 499 Store
            </h1>
          </div>

          <div className="grid grid-cols-2 gap-3">

            <Link className="rounded-xl aspect-square w-full max-w-[150px] bg-black text-yellow-400 flex items-center justify-center text-center font-bold hover:bg-gray-800 transition">
              ₹99 Store
            </Link>

            <Link className="rounded-xl aspect-square w-full max-w-[150px] bg-black text-yellow-400 flex items-center justify-center text-center font-bold hover:bg-gray-800 transition">
              ₹199 Store
            </Link>

            <Link className="rounded-xl aspect-square w-full max-w-[150px] bg-black text-yellow-400 flex items-center justify-center text-center font-bold hover:bg-gray-800 transition">
              ₹299 Store
            </Link>

            <Link className="rounded-xl aspect-square w-full max-w-[150px] bg-black text-yellow-400 flex items-center justify-center text-center font-bold hover:bg-gray-800 transition">
              ₹499 Store
            </Link>

          </div>
        </div>

        {/* Under 999 Store */}
        <div className="flex flex-col bg-black rounded-2xl p-5 border w-full sm:w-[350px] min-h-[400px] border-yellow-400 shadow-lg mx-auto lg:mx-0">

          <div>
            <h1 className="text-2xl font-extrabold text-yellow-400 mb-5">
              Under 999 Store
            </h1>
          </div>

          <div className="grid grid-cols-2 gap-3">

            <Link className="rounded-xl aspect-square w-full max-w-[150px] bg-yellow-400 text-black flex items-center justify-center text-center font-bold hover:bg-yellow-300 transition">
              ₹599 Store
            </Link>

            <Link className="rounded-xl aspect-square w-full max-w-[150px] bg-yellow-400 text-black flex items-center justify-center text-center font-bold hover:bg-yellow-300 transition">
              ₹699 Store
            </Link>

            <Link className="rounded-xl aspect-square w-full max-w-[150px] bg-yellow-400 text-black flex items-center justify-center text-center font-bold hover:bg-yellow-300 transition">
              ₹799 Store
            </Link>

            <Link className="rounded-xl aspect-square w-full max-w-[150px] bg-yellow-400 text-black flex items-center justify-center text-center font-bold hover:bg-yellow-300 transition">
              ₹999 Store
            </Link>

          </div>
        </div>

        {/* Special Deals */}
        <div className="flex flex-col bg-yellow-100 rounded-2xl p-5 border w-full sm:w-[350px] min-h-[400px] border-yellow-400 shadow-lg mx-auto lg:mx-0">

          <div>
            <h1 className="text-2xl font-extrabold text-black mb-5">
              Special Deals
            </h1>
          </div>

          <div className="grid grid-cols-2 gap-3">

            <Link className="rounded-xl aspect-square w-full max-w-[150px] bg-black text-yellow-400 flex flex-col items-center justify-center text-center hover:bg-gray-800 transition p-2">
              <h2 className="font-extrabold text-xl">50% OFF</h2>
              <p className="text-sm">Flash Sale</p>
            </Link>

            <Link className="rounded-xl aspect-square w-full max-w-[150px] bg-yellow-400 text-black flex flex-col items-center justify-center text-center hover:bg-yellow-300 transition p-2">
              <h2 className="font-extrabold text-xl">BOGO</h2>
              <p className="text-sm">Buy 1 Get 1</p>
            </Link>

            <Link className="rounded-xl aspect-square w-full max-w-[150px] bg-yellow-400 text-black flex flex-col items-center justify-center text-center hover:bg-yellow-300 transition p-2">
              <h2 className="font-extrabold text-xl">70% OFF</h2>
              <p className="text-sm">Mega Deals</p>
            </Link>

            <Link className="rounded-xl aspect-square w-full max-w-[150px] bg-black text-yellow-400 flex flex-col items-center justify-center text-center hover:bg-gray-800 transition p-2">
              <h2 className="font-extrabold text-xl">NEW</h2>
              <p className="text-sm">Arrivals</p>
            </Link>

          </div>
        </div>

      </div>
    </>
  );
}

export default Store99;