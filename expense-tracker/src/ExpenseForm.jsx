import { useState } from "react";

export default function ExpenseForm({ addExpense }) {
  const [title, setTitle] = useState("");
  const [amount, setAmount] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title || !amount) return;

    addExpense({
      id: Date.now(),
      title,
      amount: Number(amount),
    });

    setTitle("");
    setAmount("");
  };

 return (
  <form onSubmit={handleSubmit} className="flex gap-2 mb-6">
    <input
      className="flex-1 px-3 py-2 rounded bg-gray-700 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
      placeholder="Expense name"
      value={title}
      onChange={(e) => setTitle(e.target.value)}
    />

    <input
      type="number"
      className="w-28 px-3 py-2 rounded bg-gray-700 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
      placeholder="Amount"
      value={amount}
      onChange={(e) => setAmount(e.target.value)}
    />

    <button
      className="bg-blue-600 hover:bg-blue-700 transition px-4 py-2 rounded font-semibold"
    >
      Add
    </button>
  </form>
);

}
