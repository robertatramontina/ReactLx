import "./cards.css";
import ComponentCard from "./ComponentCard";
import { CORE_CONCEPTS } from "../../data/coreConcepts";
import ShoppingItem from "../ShoppingItem";
import { shoppingData } from "../../data/ourData";
 
export default function CardBox() {
  return (
    <div className="c-card-box">
      <h5>Carregamento de Listas</h5>

        <div className="d-flex flex-wrap justify-content-center gap-3">
      {CORE_CONCEPTS.map((item) => (
        <ComponentCard {...item} key={item.title} />
      ))}
      
      </div>

      <h5>Carregamento de Compras</h5>
      <div className="row">
      {shoppingData.map((item) =>         <ShoppingItem {...item} key={item.id} />
      )}

      </div>

      

    </div>
  );
}
 