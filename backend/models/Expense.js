import mongoose from "mongoose";

const expenseSchema = new mongoose.Schema({
  userId: { type: String, required: true },        // reference to the username
  category: { type: String, required: true },
  amount: { type: Number, required: true },
  note: { type: String, default: "" },
  date: { type: Date, default: Date.now },         // stores the date automatically
});

export default mongoose.model("Expense", expenseSchema);
