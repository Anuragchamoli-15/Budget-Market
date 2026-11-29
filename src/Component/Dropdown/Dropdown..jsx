function Dropdown() {
  return (
    <div className="w-[300px] my-[25px] ml-auto flex flex-col gap-[10px]">

      <label
        htmlFor="categary-select"
        className="block text-[16px] font-semibold text-[#333] mb-[4px]"
      >
        Select your category
      </label>

      <select
        name="categary"
        id="categary-select"
        className="w-full box-border py-[12px] px-[14px] border border-[#ccc] rounded-[8px] bg-white text-[#333] text-[15px] outline-none cursor-pointer transition-all duration-300 ease-in-out hover:border-[#d4af37] focus:border-[#d4af37] focus:shadow-[0_0_0_3px_rgba(212,175,55,0.15)]"
      >
        <option value="">Select your type</option>
        <option value="men">Men</option>
        <option value="women">Women</option>
        <option value="homedecore">Home Decor</option>
        <option value="grocary">Grocery</option>
        <option value="kids">Kids</option>
        <option value="toys">Toys & More</option>
        <option value="electronic">Electronic</option>
      </select>

    </div>
  );
}

export default Dropdown;