import Herocards from "../HeroCard/Herocards";
import ClothsCardData from "../Data/Data";
import Dropdown from "../Dropdown/Dropdown.";
import Herocard2 from "../HeroCard/Herocard2";
import Store99 from "../HeroCard/Store99";


function Home() {
  return (
    <>
      <main className=" bg-[#F8F5E9]">
        <Herocards></Herocards>
        <Herocard2></Herocard2>
        <Store99></Store99>
        <Dropdown></Dropdown>
        <ClothsCardData></ClothsCardData> {/* clothessection */}
      </main>
    </>
  );
}

export default Home;
