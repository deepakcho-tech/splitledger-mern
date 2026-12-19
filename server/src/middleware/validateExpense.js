import mongoose from "mongoose";

export function validateObjectId(req, res, next) {
  if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
    return res.status(400).json({ error: "Invalid expense ID format" });
  }
  return next();
}

export function validateCreateExpense(req, res, next) {
  const { title, amount, paidBy, category, dueDate } = req.body ?? {};
  const errors = [];

  if (typeof title !== "string" || !title.trim()) errors.push("title is required");
  const numericAmount = Number(amount);
  if (!Number.isFinite(numericAmount) || numericAmount <= 0) {
    errors.push("amount must be a positive number");
  }
  if (typeof paidBy !== "string" || !paidBy.trim()) errors.push("paidBy is required");
  if (category !== undefined && typeof category !== "string") {
    errors.push("category must be a string");
  }
  if (dueDate !== undefined && dueDate !== null && dueDate !== "") {
    if (Number.isNaN(Date.parse(dueDate))) errors.push("dueDate must be a valid date");
  }

  if (errors.length > 0) {
    return res.status(400).json({ error: "Validation failed", details: errors });
  }

  req.validatedExpense = {
    title: title.trim(),
    amount: Number(numericAmount.toFixed(2)),
    paidBy: paidBy.trim(),
    category: category?.trim() || "General",
    dueDate: dueDate ? new Date(dueDate) : null,
  };
  return next();
}
