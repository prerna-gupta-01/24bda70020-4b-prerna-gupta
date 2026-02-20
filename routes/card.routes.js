import express from "express";
import {
  getAllCards,
  getCard,
  addCard,
  editCard,
  removeCard
} from "../controllers/card.controller.js";

const router = express.Router();

router.get("/", getAllCards);
router.get("/:id", getCard);
router.post("/", addCard);
router.put("/:id", editCard);
router.delete("/:id", removeCard);

export default router;
