export default function Summary({ expenses }) {
  const total = expenses.reduce((sum, e) => sum + e.amount, 0);

  return (
    <div className="bg-gray-700 p-4 rounded-lg mb-4 text-center">
      <h2 className="text-lg font-semibold text-gray-300">
        Total Expense
      </h2>
      <p className="text-2xl font-bold text-green-400 mt-1">
        ₹ {total}
      </p>
    </div>
  );
}
