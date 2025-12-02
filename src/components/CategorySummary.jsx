import { PieChart } from 'lucide-react';

const CATEGORY_COLORS = {
  Food: 'bg-orange-500',
  Travel: 'bg-blue-500',
  Bills: 'bg-red-500',
  Shopping: 'bg-purple-500',
  Entertainment: 'bg-pink-500',
  Health: 'bg-green-500',
  Others: 'bg-slate-500',
};

function CategorySummary({ expenses }) {
  const getCategorySummary = () => {
    const summary = {};
    expenses.forEach((exp) => {
      if (!summary[exp.category]) {
        summary[exp.category] = 0;
      }
      summary[exp.category] += parseFloat(exp.amount);
    });
    return summary;
  };

  const categorySummary = getCategorySummary();
  const categories = Object.keys(categorySummary).sort(
    (a, b) => categorySummary[b] - categorySummary[a]
  );

  const totalAmount = expenses.reduce(
    (sum, exp) => sum + parseFloat(exp.amount),
    0
  );

  return (
    <div className="bg-white rounded-xl shadow-lg overflow-hidden">
      <div className="p-6 border-b border-slate-200">
        <div className="flex items-center gap-2">
          <PieChart className="w-5 h-5 text-emerald-500" />
          <h2 className="text-xl font-bold text-slate-800">
            Category Breakdown
          </h2>
        </div>
      </div>

      <div className="p-6">
        {categories.length === 0 ? (
          <p className="text-slate-500 text-center py-4">
            No data to display
          </p>
        ) : (
          <div className="space-y-4">
            {categories.map((category) => {
              const amount = categorySummary[category];
              const percentage = ((amount / totalAmount) * 100).toFixed(1);

              return (
                <div key={category} className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="font-medium text-slate-700">
                      {category}
                    </span>
                    <span className="font-bold text-slate-800">
                      ${amount.toFixed(2)}
                    </span>
                  </div>

                  <div className="w-full bg-slate-200 rounded-full h-3 overflow-hidden">
                    <div
                      className={`h-full ${CATEGORY_COLORS[category]} transition-all duration-500`}
                      style={{ width: `${percentage}%` }}
                    />
                  </div>

                  <div className="flex items-center justify-between text-sm">
                    <span className="text-slate-500">
                      {expenses.filter((exp) => exp.category === category).length}{' '}
                      transaction(s)
                    </span>
                    <span className="text-slate-600 font-medium">
                      {percentage}%
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}

export default CategorySummary;
