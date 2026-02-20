import * as service from "../services/card.service.js";

export const getAllCards = (req, res) => {

  const page = parseInt(req.query.page) || 1;
  const limit = parseInt(req.query.limit) || 10;

  res.json(service.getCards(page, limit));
};

export const getCard = (req, res) => {
  const card = service.getCardById(req.params.id);
  if (!card) return res.status(404).send("Card not found");
  res.json(card);
};

export const addCard = (req, res) => {
  const card = service.createCard(req.body);
  res.json(card);
};

export const editCard = (req, res) => {
  const card = service.updateCard(req.params.id, req.body);
  if (!card) return res.status(404).send("Card not found");
  res.json(card);
};

export const removeCard = (req, res) => {
  service.deleteCard(req.params.id);
  res.send("Card deleted");
};
