import { useParams, Link } from "react-router-dom";
import data from "../data/christmasData";
import GiftCard from "../components/cards/Giftcard"


export default function GiftDetail() {

    const { id } = useParams();

    const gift = data.gifts.find(
        (gift) => gift.id === Number(id)
    );

    if (!gift) {
        return (
            <div className="alert alert-danger mt-4">
                Prenda não encontrada.
            </div>
        );
    }

    console.log(gift);

    return (
        <div>
            <h1>Detalhe da prenda</h1>
            <GiftCard {...gift}/>

            <Link to="/christmas-gifts"
                state={{ responsible: gift.responsible}}
                className="btn btn-secondary mt-4">
                Voltar às prendas
            </Link>
        </div>
    );
}