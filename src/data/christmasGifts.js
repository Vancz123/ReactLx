export const giftsByOwner = {
  Sonic: [
    {
      id: "sonic-to-tails-shirt",
      name: "Prenda para o Tails: Novo Kit Para a Oficina do Tails",
      description: "Um novo kit para a oficina do Tails, oferecido pelo Sonic. Com O Tails e os seus Gadgets , não há nada que não consiga fazer.",
      price: 19.99,
      stores: [
        { name: "Fnac", url: "https://www.fnac.pt" },
        { name: "Worten", url: "https://www.worten.pt" }
      ]
    },
    {
      id: "sonic-to-tails-friends-game",
      name: "Prenda para os amigos do Tails: jogo de tabuleiro",
      description: "Um jogo de tabuleiro para o Tails e os seus amigos.",
      price: 24.99,
      stores: [
        { name: "FNAC", url: "https://www.fnac.pt" },
        { name: "Toys R Us", url: "https://www.toysrus.pt" }
      ]
    }
  ],
  Tails: [
    {
      id: "tails-building-set",
      name: "Prenda para o Sonic: Um Novo Tornado MK2",
      description: "Um novo Tornado MK2 para o Sonic, oferecido pelo Tails. Para compensar o ultimo aviao ter explodido na batalha contra o eggman",
      price: 0.00,
      stores: [
        { name: "Oficina Do Tails", url: "https://static.wikia.nocookie.net/sonic/images/8/8f/Tails-Lab-Sonic-Runners.png/revision/latest/thumbnail/width/360/height/360?cb=20150426113417" },
        { name: "Mystic Ruins", url: "https://static.wikia.nocookie.net/sonic/images/0/06/Mystic-Ruins-Sonic-Adventure.png/revision/latest/scale-to-width-down/1200?cb=20231020143050" }
      ]
    },
    {
      id: "tails-friends-puzzle",
      name: "Prenda para os amigos do Sonic: puzzle",
      description: "Um puzzle para montar com os amigos do Tails. A Amy vai Adorar Haha",
      price: 14.99,
      stores: [
        { name: "Fnac", url: "https://www.fnac.pt" },
        { name: "Amazon", url: "https://www.amazon.es" }
      ]
    }
  ],
  Knuckles: []
};

export function isValidGiftData(data) {
  if (data === null || typeof data !== "object" || Array.isArray(data)) {
    return false;
  }

  const owners = ["Sonic", "Tails", "Knuckles"];
  const allGifts = [];

  for (const owner of owners) {
    if (!Array.isArray(data[owner])) {
      return false;
    }

    allGifts.push(...data[owner]);
  }

  const giftsAreValid = allGifts.every(
    (gift) =>
      gift !== null &&
      typeof gift === "object" &&
      typeof gift.id === "string" &&
      typeof gift.name === "string" &&
      typeof gift.description === "string" &&
      typeof gift.price === "number" &&
      Number.isFinite(gift.price) &&
      Array.isArray(gift.stores) &&
      gift.stores.every(
        (store) =>
          store !== null &&
          typeof store === "object" &&
          typeof store.name === "string" &&
          typeof store.url === "string"
      )
  );

  if (!giftsAreValid) {
    return false;
  }

  const giftIds = allGifts.map((gift) => gift.id);

  return new Set(giftIds).size === giftIds.length;
}
