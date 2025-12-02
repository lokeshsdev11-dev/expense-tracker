import { Pie } from 'react-chartjs-2';
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from 'chart.js';
import { BarChart3 } from 'lucide-react';

ChartJS.register(ArcElement, Tooltip, Legend);

const CHART_COLORS = {
  Food: '#f97316',
  Travel: '#3b82f6',
  Bills: '#ef4444',
  Shopping: '#a855f7',
  Entertainment: '#ec4899',
  Health: '#22c55e',
  Others: '#64748b',
};

function ExpenseChart({ expenses }) {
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
  const categories = Object.keys(categorySummary);

  const chartData = {
    labels: categories,
    datasets: [
      {
        data: categories.map((cat) => categorySummary[cat]),
        backgroundColor: categories.map((cat) => CHART_COLORS[cat]),
        borderColor: '#ffffff',
        borderWidth: 2,
      },
    ],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: true,
    plugins: {
      legend: {
        position: 'bottom',
        labels: {
          padding: 15,
          font: {
            size: 12,
            family: 'system-ui',
          },
          usePointStyle: true,
          pointStyle: 'circle',
        },
      },
      tooltip: {
        callbacks: {
          label: function (context) {
            const label = context.label || '';
            const value = context.parsed || 0;
            const total = context.dataset.data.reduce((a, b) => a + b, 0);
            const percentage = ((value / total) * 100).toFixed(1);
            return `${label}: $${value.toFixed(2)} (${percentage}%)`;
          },
        },
        backgroundColor: 'rgba(0, 0, 0, 0.8)',
        padding: 12,
        cornerRadius: 8,
        titleFont: {
          size: 14,
        },
        bodyFont: {
          size: 13,
        },
      },
    },
  };

  return (
    <div className="bg-white rounded-xl shadow-lg overflow-hidden">
      <div className="p-6 border-b border-slate-200">
        <div className="flex items-center gap-2">
          <BarChart3 className="w-5 h-5 text-emerald-500" />
          <h2 className="text-xl font-bold text-slate-800">
            Expense Distribution
          </h2>
        </div>
      </div>

      <div className="p-6">
        {categories.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-slate-500">No data to visualize</p>
          </div>
        ) : (
          <div className="w-full max-w-sm mx-auto">
            <Pie data={chartData} options={options} />
          </div>
        )}
      </div>
    </div>
  );
}

export default ExpenseChart;
