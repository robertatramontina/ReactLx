import { useState } from 'react';
import ButtonComponent from './ButtonComponent';

export default function Discount() {
    const [price, setPrice] = useState(100);
    

    return (
        <div>
        <p>{price}€</p>
        <ButtonComponent functionForClick={()=>setPrice(75)}>Aplicar desconto</ButtonComponent>
        </div>
    );
    }
 

