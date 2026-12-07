import ButtonComponent from "./ButtonComponent";

export default function FirstComponent() {
  return (
    <div>
      <h1>Primeiro Componente</h1>
      <p>Este é o meu primeiro componente React!</p>
      <ButtonComponent functionForClick={() => alert("Registo clicado!")}> Registo </ButtonComponent>
    </div>
  );
}