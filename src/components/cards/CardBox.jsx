import "./cards.css";
import ComponentCard from "./ComponentCard";
import { CORE_CONCEPTS } from "../../data/coreConcepts";

export default function CardBox() {
    return (
        <div className="container">
            <div className="row">
                <h5>Carregamento de Listas</h5>

                {CORE_CONCEPTS.map((item) => (
                    <ComponentCard className="col-3" {...item} key={item.title} />
                ))}
            </div>
        </div>
    );
}
