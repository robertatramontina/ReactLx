import ButtonComponent from "../components/ButtonComponent";
import { useState } from "react";
import data from "../data/christmasData";
import { Link, useLocation } from "react-router-dom";
import "./ChristmasGifts.css";

export default function ChristmasGifts() {
const location = useLocation();

const [selectedPerson, setSelectedPerson] = useState(
    location.state?.responsible
);

    const handleButtonClick = (responsible) => {
        setSelectedPerson(responsible);
    };

    if (!Array.isArray(data?.gifts)) {
        return (
            <p className="alert alert-danger mt-4">
                Erro ao carregar os dados das prendas.
            </p>
        );
    }

    const filteredGifts = data.gifts.filter(
    (gift) => gift.responsible === selectedPerson
    );

    console.log(filteredGifts);

    return (
        <div className="christmas-gifts">
            <h1>Prendas de Natal</h1>

            <p className="text-muted mb-4">
                Seleciona um responsável para consultar as suas prendas.
            </p>

            <div className="d-flex justify-content-center gap-3">
                <ButtonComponent isActive={selectedPerson === 'Roberta'} functionForClick={() => handleButtonClick('Roberta')}>
                    Roberta
                </ButtonComponent>
                <ButtonComponent isActive={selectedPerson === 'Rodrigo'} functionForClick={() => handleButtonClick('Rodrigo')}>
                    Rodrigo
                </ButtonComponent>
                <ButtonComponent
                    isActive={selectedPerson === 'Maria'}
                    functionForClick={() => handleButtonClick('Maria')}>
                    Maria
                </ButtonComponent>
            </div>

            <div className="list-group mt-4 mx-auto"
            style={{ maxWidth: '600px' }}>

            {filteredGifts.map((gift) => (
                <Link
                    key={gift.id}
                    to={`/gift-detail/${gift.id}`}
                    className="list-group-item list-group-item-action d-flex align-items-center gap-3"
                >
                    <img
                        src={gift.image}
                        alt={gift.name}
                        style={{ width: '80px', height: '80px', objectFit: 'contain' }}
                    />

                    <div className="text-start">
                        <h5>{gift.name}</h5>
                        <p className="mb-0 text-muted">
                            {gift.price.toFixed(2)} €
                        </p>
                    </div>

                    <span className="ms-auto">❯</span>

                </Link>
            ))}
        </div>

        {selectedPerson && filteredGifts.length === 0 && (
            <p className="alert alert-warning mt-4">
                {selectedPerson} não tem prendas atribuídas.
            </p>
        )}

        </div>
    );
}