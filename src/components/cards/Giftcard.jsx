export default function GiftCard({
    name,
    description,
    price,
    responsible,
    image, 
    recipient, 
    store
}) {
    return (
        <div className="card mx-auto shadow-sm"
             style={{ width: '22rem' }}>

            <img src={image}
                 className="card-img-top"
                 alt={name} />

            <div className="card-body">
                <h3 className="card-title">{name}</h3>

                <p className="card-text">{description}</p>

                <p><strong>Preço:</strong> {price} €</p>

                <p><strong>Responsável:</strong> {responsible}</p>

                <p><strong>Destinatário:</strong> {recipient}</p>

                <p><strong>Loja:</strong> {store}</p>
            </div>
        </div>
    );
}