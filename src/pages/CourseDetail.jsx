import { useParams } from "react-router-dom";
import GiftCard from "../components/cards/Giftcard";

export default function CourseDetail(){
    let {name} = useParams();
    console.log(name);
    
    return (
        <div className="container mt-4">
            <h1>Detalhe da prenda</h1>

            <GiftCard {...gift} />
        </div>
    );
}