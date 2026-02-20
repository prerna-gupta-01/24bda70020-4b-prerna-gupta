let cards = [];

export const getCards = (page = 1, limit = 10) => {

  const startIndex = (page - 1) * limit;
  const endIndex = page * limit;

  const paginatedCards = cards.slice(startIndex, endIndex);

  return {
    totalCards: cards.length,
    totalPages: Math.ceil(cards.length / limit),
    currentPage: page,
    limit: limit,
    cards: paginatedCards,
    next: {
      page: page + 1,
      limit: limit
    },
    previous: {
      page: page - 1,
      limit: limit
    }
  };
};

export const getCardById = (id) => {
  return cards.find(c => c.id == id);
};

export const createCard = (data) => {
  const newCard = {
    id: Date.now(),
    ...data
  };
  cards.push(newCard);
  return newCard;
};

export const updateCard = (id, data) => {
  let card = cards.find(c => c.id == id);
  if (!card) return null;

  Object.assign(card, data);
  return card;
};

export const deleteCard = (id) => {
  cards = cards.filter(c => c.id != id);
};
