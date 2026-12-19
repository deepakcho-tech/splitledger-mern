import { Router } from "express";
import {
  createExpense,
  deleteExpense,
  listExpenses,
  toggleSettleExpense,
} from "../controllers/expenseController.js";
import { validateCreateExpense, validateObjectId } from "../middleware/validateExpense.js";

const router = Router();
router.get("/", listExpenses);
router.post("/", validateCreateExpense, createExpense);
router.patch("/:id/settle", validateObjectId, toggleSettleExpense);
router.delete("/:id", validateObjectId, deleteExpense);

export default router;
