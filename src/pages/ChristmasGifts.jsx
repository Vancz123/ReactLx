import { useState } from "react";
import { Link } from "react-router-dom";
import { giftsByOwner, isValidGiftData } from "../data/christmasGifts.js";

const owners = ["Sonic", "Tails", "Knuckles"];

export default function ChristmasGifts() {
  const [activeOwner, setActiveOwner] = useState(null);

  if (!isValidGiftData(giftsByOwner)) {
    return (
      <main>
        <h1>Prendas de Natal</h1>
        <p role="alert">Não foi possível carregar as prendas. Tente novamente.</p>
      </main>
    );
  }

  const gifts = activeOwner ? giftsByOwner[activeOwner] : null;

  return (
    <main>
      <h1>Prendas de Natal</h1>
      <div className="gift-tabs" role="tablist" aria-label="Responsável pelas prendas">
        {owners.map((owner) => (
          <button
            key={owner}
            id={`tab-${owner.toLowerCase()}`}
            type="button"
            role="tab"
            aria-selected={activeOwner === owner}
            aria-controls="gift-list-panel"
            className={activeOwner === owner ? "gift-tab is-active" : "gift-tab"}
            onClick={() => setActiveOwner(owner)}
          >
            {owner}
          </button>
        ))}
      </div>
      <section
        id="gift-list-panel"
        className="gift-list-panel"
        role="tabpanel"
        aria-labelledby={activeOwner ? `tab-${activeOwner.toLowerCase()}` : undefined}
      >
        {activeOwner ? (
          <>
            <h2>Prendas que {activeOwner} vai comprar</h2>
            {gifts.length > 0 ? (
              <ul className="gift-list">
                {gifts.map((gift) => (
                  <li key={gift.id}>
                    <Link to={`/prendas-natal/${gift.id}`}>{gift.name}</Link>
                  </li>
                ))}
              </ul>
            ) : (
              <p>Ainda não há prendas atribuídas a {activeOwner}.</p>
            )}
          </>
        ) : (
          <p className="gift-list-prompt">
            Selecione Sonic, Tails ou Knuckles para ver as prendas. Conhecendo o Knuckles ele deve se ter esquecido de comprar alguma prenda,Knucklehead!
          </p>
        )}
      </section>
    </main>
  );
}
