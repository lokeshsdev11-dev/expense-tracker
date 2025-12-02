import { Trash2, Calendar, Tag } from 'lucide-react';

const CATEGORY_COLORS = {
  Food: 'bg-orange-100 text-orange-700 border-orange-200',
  Travel: 'bg-blue-100 text-blue-700 border-blue-200',
  Bills: 'bg-red-100 text-red-700 border-red-200',
  Shopping: 'bg-purple-100 text-purple-700 border-purple-200',
  Entertainment: 'bg-pink-100 text-pink-700 border-pink-200',
  Health: 'bg-green-100 text-green-700 border-green-200',
  Others: 'bg-slate-100 text-slate-700 border-slate-200',
};

function ExpenseList({ expenses, onDelete }) {
  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    });
  };

  if (expenses.length === 0) {
    return (
      <div className="bg-white rounded-xl shadow-lg p-12 text-center">
        <div className="text-slate-300 mb-4">
          <Tag className="w-16 h-16 mx-auto" />
        </div>
        <h3 className="text-xl font-semibold text-slate-600 mb-2">
          No expenses found
        </h3>
        <p className="text-slate-500">
          Start tracking your expenses by adding one above
        </p>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-xl shadow-lg overflow-hidden">
      <div className="p-6 border-b border-slate-200">
        <h2 className="text-2xl font-bold text-slate-800">Recent Expenses</h2>
      </div>

      <div className="divide-y divide-slate-200">
        {expenses.map((expense) => (
          <div
            key={expense.id}
            className="p-6 hover:bg-slate-50 transition-colors group"
          >
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-2">
                  <span
                    className={`px-3 py-1 rounded-full text-xs font-medium border ${
                      CATEGORY_COLORS[expense.category]
                    }`}
                  >
                    {expense.category}
                  </span>
                  <span className="flex items-center gap-1 text-sm text-slate-500">
                    <Calendar className="w-4 h-4" />
                    {formatDate(expense.date)}
                  </span>
                </div>

                {expense.note && (
                  <p className="text-slate-600 mb-2">{expense.note}</p>
                )}
              </div>

              <div className="flex items-center gap-4 ml-4">
                <div className="text-right">
                  <p className="text-2xl font-bold text-slate-800">
                    ${parseFloat(expense.amount).toFixed(2)}
                  </p>
                </div>

                <button
                  onClick={() => onDelete(expense.id)}
                  className="p-2 text-slate-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-all opacity-0 group-hover:opacity-100"
                  title="Delete expense"
                >
                  <Trash2 className="w-5 h-5" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default ExpenseList;
