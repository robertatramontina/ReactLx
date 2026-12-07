import ButtonComponent from "./ButtonComponent";
import './Login.css';
import { useState } from "react";

export default function Login({user = 'Roberta'}) {
    const [isActive, setIsActive] = useState(false);

    function handleLogin() {
        setIsActive(true);
        console.log(user);
        alert(`Olá, ${user}!`);
    }

    return (
    
    <form className="login-form">
        <label>User:</label>
        <input type="text" value={user} readOnly />
        <label>Password:</label>
        <input type="password" />
      
      <ButtonComponent isActive={isActive} functionForClick={handleLogin}>Login</ButtonComponent>
    </form>
  );
}