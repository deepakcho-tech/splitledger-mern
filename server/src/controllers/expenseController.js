import { Expense } from "../models/Expense.js";

export async function listExpenses(req, res, next) {
  try {
    const filter = {};
    if (req.query.status === "open" || req.query.status === "settled") {
      filter.status = req.query.status;
    }
    const expenses = await Expense.find(filter).sort({ createdAt: -1 });
    const summary = expenses.reduce(
      (acc, item) => {
        if (item.status === "open") acc.openTotal += item.amount;
        else acc.settledTotal += item.amount;
        return acc;
      },
      { openTotal: 0, settledTotal: 0 }
    );
    res.json({ expenses, summary });
  } catch (err) {
    next(err);
  }
}

export async function createExpense(req, res, next) {
  try {
    const created = await Expense.create(req.validatedExpense);
    res.status(201).json(created);
  } catch (err) {
    next(err);
  }
}

export async function toggleSettleExpense(req, res, next) {
  try {
    const expense = await Expense.findById(req.params.id);
    if (!expense) return res.status(404).json({ error: "Expense not found" });
    expense.status = expense.status === "open" ? "settled" : "open";
    await expense.save();
    res.json(expense);
  } catch (err) {
    next(err);
  }
}

export async function deleteExpense(req, res, next) {
  try {
    const deleted = await Expense.findByIdAndDelete(req.params.id);
    if (!deleted) return res.status(404).json({ error: "Expense not found" });
    res.status(204).send();
  } catch (err) {
    next(err);
  }
}
