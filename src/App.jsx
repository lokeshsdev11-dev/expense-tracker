import { useState, useEffect } from 'react';
import { Wallet, Plus, Filter, TrendingUp } from 'lucide-react';
import ExpenseForm from './components/ExpenseForm';
import ExpenseList from './components/ExpenseList';
import CategorySummary from './components/CategorySummary';
import ExpenseChart from './components/ExpenseChart';
import FilterPanel from './components/FilterPanel';

function App() {
  const [expenses, setExpenses] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [filters, setFilters] = useState({
    category: 'all',
    startDate: '',
    endDate: '',
    minAmount: '',
    maxAmount: '',
  });
  const [sortBy, setSortBy] = useState('date');

  useEffect(() => {
    const stored = localStorage.getItem('expenses');
    if (stored) {
      setExpenses(JSON.parse(stored));
    }
  }, []);

  useEffect(() => {
    localStorage.setItem('expenses', JSON.stringify(expenses));
  }, [expenses]);

  const addExpense = (expense) => {
    const newExpense = {
      ...expense,
      id: Date.now().toString(),
      createdAt: new Date().toISOString(),
    };
    setExpenses([newExpense, ...expenses]);
    setShowForm(false);
  };

  const deleteExpense = (id) => {
    setExpenses(expenses.filter((exp) => exp.id !== id));
  };

  const getFilteredExpenses = () => {
    let filtered = [...expenses];

    if (filters.category !== 'all') {
      filtered = filtered.filter((exp) => exp.category === filters.category);
    }

    if (filters.startDate) {
      filtered = filtered.filter((exp) => exp.date >= filters.startDate);
    }

    if (filters.endDate) {
      filtered = filtered.filter((exp) => exp.date <= filters.endDate);
    }

    if (filters.minAmount) {
      filtered = filtered.filter(
        (exp) => parseFloat(exp.amount) >= parseFloat(filters.minAmount)
      );
    }

    if (filters.maxAmount) {
      filtered = filtered.filter(
        (exp) => parseFloat(exp.amount) <= parseFloat(filters.maxAmount)
      );
    }

    if (sortBy === 'date') {
      filtered.sort((a, b) => new Date(b.date) - new Date(a.date));
    } else if (sortBy === 'amount') {
      filtered.sort((a, b) => parseFloat(b.amount) - parseFloat(a.amount));
    }

    return filtered;
  };

  const filteredExpenses = getFilteredExpenses();
  const totalExpense = filteredExpenses.reduce(
    (sum, exp) => sum + parseFloat(exp.amount),
    0
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100">
      <div className="max-w-7xl mx-auto px-4 py-8">
        <header className="mb-8">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="bg-emerald-500 p-3 rounded-xl shadow-lg">
                <Wallet className="w-8 h-8 text-white" />
              </div>
              <div>
                <h1 className="text-3xl font-bold text-slate-800">
                  Expense Tracker
                </h1>
                <p className="text-slate-600">
                  Manage your daily expenses smartly
                </p>
              </div>
            </div>
            <button
              onClick={() => setShowForm(!showForm)}
              className="bg-emerald-500 hover:bg-emerald-600 text-white px-6 py-3 rounded-lg font-medium shadow-lg hover:shadow-xl transition-all flex items-center gap-2"
            >
              <Plus className="w-5 h-5" />
              Add Expense
            </button>
          </div>

          <div className="mt-6 bg-white rounded-xl shadow-lg p-6">
            <div className="flex items-center gap-2 mb-2">
              <TrendingUp className="w-5 h-5 text-emerald-500" />
              <span className="text-slate-600 font-medium">Total Expenses</span>
            </div>
            <p className="text-4xl font-bold text-slate-800">
              ${totalExpense.toFixed(2)}
            </p>
            <p className="text-sm text-slate-500 mt-1">
              {filteredExpenses.length} transaction(s)
            </p>
          </div>
        </header>

        {showForm && (
          <div className="mb-8">
            <ExpenseForm
              onSubmit={addExpense}
              onCancel={() => setShowForm(false)}
            />
          </div>
        )}

        <div className="mb-8">
          <FilterPanel
            filters={filters}
            setFilters={setFilters}
            sortBy={sortBy}
            setSortBy={setSortBy}
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-6">
            <ExpenseList
              expenses={filteredExpenses}
              onDelete={deleteExpense}
            />
          </div>

          <div className="space-y-6">
            <CategorySummary expenses={filteredExpenses} />
            <ExpenseChart expenses={filteredExpenses} />
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
