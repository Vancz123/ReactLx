import Card from "../components/Card.jsx";
import Delete from "../components/delete.jsx";
import Discount from "../components/Discount.jsx";
import Login from "../components/Login.jsx";
import ShoppingItem from "../components/ShoppingItem.jsx";
import { shoppingItems, userData } from "../data/ourData.js";

export default function ContentPage() {
    return (
        <main>
            <h1>Conteúdos</h1>
            <section className="shopping-list">
                <h2>Lista de Compras</h2>
                <ul>
                    {shoppingItems.map(({ id, item, quantity }) => (
                        <ShoppingItem key={id} item={item} quantity={quantity} />
                    ))}
                </ul>
            </section>
            <Discount />
            <Delete />
            <Login user="Gabriel" />
            <section id="next-steps">
                <Card
                    firstName={userData.firstName}
                    lastName={userData.lastName}
                    title={userData.title}
                />
                <Card firstName="Bruno" title="Coordenador" />
                <Card firstName="Antonio" title="Formador" />
            </section>
        </main>
    );
}