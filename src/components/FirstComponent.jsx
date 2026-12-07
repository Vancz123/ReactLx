import ButtonComponent from "./ButtonComponent.jsx";

export default function FirstComponent() {
    return (
        <div className="first-component">
            <p>Primeiro componente de React!</p>
            <ButtonComponent functionForClick={() => alert('Registar clicked!')}> Registar </ButtonComponent>
        </div>
    );
}