import { Link, useParams } from "react-router-dom";
import { giftsByOwner, isValidGiftData } from "../data/christmasGifts.js";

export default function ChristmasGiftDetails() {
  const { productId } = useParams();

  if (!isValidGiftData(giftsByOwner)) {
    return (
      <main>
        <h1>Prendas de Natal</h1>
        <p role="alert">Não foi possível carregar os dados das prendas.</p>
        <Link to="/prendas-natal">Voltar às prendas de Natal</Link>
      </main>
    );
  }

  const product = Object.values(giftsByOwner)
    .flat()
    .find((gift) => gift.id === productId);

  if (!product) {
    return (
      <main>
        <h1>Produto não encontrado</h1>
        <p>O produto pedido não existe na lista de prendas.</p>
        <Link to="/prendas-natal">Voltar às prendas de Natal</Link>
      </main>
    );
  }

  return (
    <main>
      <h1>{product.name}</h1>
      <p>{product.description}</p>
      <section className="gift-purchase-details" aria-labelledby="gift-purchase-heading">
        <h2 id="gift-purchase-heading">Preço e onde comprar</h2>
        <p>
          Preço indicativo:{" "}
          {new Intl.NumberFormat("pt-PT", {
            style: "currency",
            currency: "EUR"
          }).format(product.price)}
        </p>
        <h3>Lojas para procurar</h3>
        <ul className="gift-store-list">
          {product.stores.map((store) => (
            <li key={store.url}>
              <a href={store.url} target="_blank" rel="noopener noreferrer">
                {store.name}
              </a>
            </li>
          ))}
        </ul>
        <p className="gift-price-note">
          O preço é um exemplo e pode variar conforme a loja e a disponibilidade, Não existem lojas em Angel Island haha.
        </p>
      </section>
      <Link to="/prendas-natal">Voltar às prendas de Natal</Link>
    </main>
  );
}
