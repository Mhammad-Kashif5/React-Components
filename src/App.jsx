import { Cart1 } from "./Components/CardList/Cart1";
import { Cart2 } from "./Components/CardList/Cart2";
import { Cart3 } from "./Components/CardList/Cart3";
// import { Cart } from "./Components//Card";
import "./App.css"
function CardItems() {
  return <>
    <div className="cardContainer">
      <Cart1 />
      <Cart2 />
      <Cart3 />
      {/* <div>
        <Cart />
      </div> */}
    </div>

  </>

}
export default CardItems;