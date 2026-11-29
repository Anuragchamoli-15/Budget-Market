import Herocards from "../HeroCard/Herocards";
import ClothsCardData from "../Data/Data";
import Dropdown from "../Dropdown/Dropdown.";

function Home() {
  return (
    <>
      <main className=" bg-[#F8F5E9]">
        <Herocards></Herocards>
        <Dropdown></Dropdown>
        <ClothsCardData></ClothsCardData> {/* clothessection */}
      </main>
    </>
  );
}

export default Home;
