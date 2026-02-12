export default function ExpenseList({ expenses, deleteExpense }) {
 if (expenses.length === 0) {
  return (
    <p className="text-center text-gray-400">
      No expenses added yet
    </p>
  );
}

return (
  <ul className="space-y-2">
    {expenses.map((e) => (
      <li
        key={e.id}
        className="flex justify-between items-center bg-gray-700 px-4 py-2 rounded hover:bg-gray-600 transition"
      >
        <span>{e.title}</span>
        <div className="flex items-center gap-3">
          <span className="text-green-400 font-semibold">
            ₹ {e.amount}
          </span>
          <button
            onClick={() => deleteExpense(e.id)}
            className="text-red-400 hover:text-red-500"
          >
            ✕
          </button>
        </div>
      </li>
    ))}
  </ul>
);

}
