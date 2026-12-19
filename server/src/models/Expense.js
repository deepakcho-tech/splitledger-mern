import mongoose from "mongoose";

const expenseSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true, maxlength: 120 },
    amount: { type: Number, required: true, min: 0.01 },
    paidBy: { type: String, required: true, trim: true, maxlength: 80 },
    category: { type: String, trim: true, default: "General", maxlength: 40 },
    dueDate: { type: Date, default: null },
    status: { type: String, enum: ["open", "settled"], default: "open" },
  },
  { timestamps: true }
);

export const Expense = mongoose.model("Expense", expenseSchema);
