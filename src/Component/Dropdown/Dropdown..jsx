import { useContext } from "react";
import { DataContext } from "../Store";

function Dropdown() {
  const { setdropdownValue } = useContext(DataContext);

  const category = (e) => {
    setdropdownValue(e.target.value);
  };

  return (
    <div className="w-75 my-6.25  ml-5  flex flex-col gap-2.5">
      <label
        htmlFor="categary-select"
        className="block text-[16px] font-bold text-[19px] text-[#333] mb-1"
      >
        Select your category
      </label>

      <select
        name="categary"
        id="categary-select"
        className="w-full box-border py-3 px-3.5 border border-[#ccc] rounded-lg bg-black text-[#fff] text-[15px] outline-none cursor-pointer transition-all duration-300 ease-in-out hover:border-[#d4af37] focus:border-[#d4af37] focus:shadow-[0_0_0_3px_rgba(212,175,55,0.15)]"
        onChange={category}
      >
        <option value="all">All</option>
        <option value="men">Men</option>
        <option value="women">Women</option>
        <option value="homedecore">Home Decor</option>
        <option value="grocary">Grocery</option>
        <option value="toys">Toys & More</option>
        <option value="electronic">Electronic Items</option>
      </select>
    </div>
  );
}

export default Dropdown;
