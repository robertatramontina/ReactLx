import React, { useState } from 'react';
import ButtonComponent from './ButtonComponent';


export default function Delete() {      
    const [showDiv, setShowDiv] = useState(false);

    function deleteFunction() {
        setShowDiv(true);
    }
    
    return (

        <div>
            
            <ButtonComponent className="btn btn-danger" functionForClick={deleteFunction}>Delete</ButtonComponent>

            {showDiv ? (
                  <div onClick={() => setShowDiv(false)}>
                    <p>Are you sure?</p>
                    <p>These changes cannot be undone.</p>

                    <ButtonComponent className="btn btn-danger">
                        Proceed
                    </ButtonComponent>
                </div>
            ) : null}

        </div>
    );
}