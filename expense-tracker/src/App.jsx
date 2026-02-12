import { useEffect, useState } from "react";
import ExpenseForm from "./ExpenseForm.jsx";
import ExpenseList from "./ExpenseList.jsx";
import Summary from "./Summary.jsx";


function App() {
  const [expenses, setExpenses] = useState([]);

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("expenses"));
    if (saved) setExpenses(saved);
  }, []);

  useEffect(() => {
    localStorage.setItem("expenses", JSON.stringify(expenses));
  }, [expenses]);

  const addExpense = (expense) => {
    setExpenses([...expenses, expense]);
  };

  const deleteExpense = (id) => {
    setExpenses(expenses.filter((e) => e.id !== id));
  };

  return (
  <div className="min-h-screen bg-gray-900 flex items-center justify-center px-4">
    <div className="w-full max-w-xl bg-gray-800 text-white p-6 rounded-xl shadow-lg">
      <h1 className="text-3xl font-bold text-center mb-6">
        Expense Tracker
      </h1>

      <ExpenseForm addExpense={addExpense} />
      <Summary expenses={expenses} />
      <ExpenseList expenses={expenses} deleteExpense={deleteExpense} />
    </div>
  </div>
);

}

export default App;
