import React from 'react';
import { useExpense } from '../context/ExpenseContext';
import { Trash2, Calendar, Zap } from 'lucide-react';

export const Dashboard: React.FC = () => {
  const { expenses, users, deleteExpense } = useExpense();

  const totalSpent = expenses.reduce((acc, curr) => acc + curr.amount, 0);

  const getUserName = (id: string) => users.find(u => u.id === id)?.name || 'Unknown';

  const getCategoryBadgeClass = (cat: string) => {
    switch (cat) {
      case 'Food & Dining': return 'badge-danger';
      case 'Transportation': return 'badge-accent';
      case 'Accommodation': return 'badge-success';
      default: return 'badge-secondary';
    }
  };

  return (
    <div className="glass-panel" style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
      
      {/* Summary Header */}
      <div className="flex justify-between items-center" style={{ paddingBottom: '1rem', borderBottom: '1px solid var(--border-color)' }}>
        <div>
          <h2 className="heading-3">Total Activity</h2>
          <p className="text-muted text-small">{expenses.length} Records</p>
        </div>
        <div style={{ textAlign: 'right' }}>
          <span className="text-gradient heading-2">${totalSpent.toFixed(2)}</span>
        </div>
      </div>

      {/* Expenses List */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', maxHeight: '400px', overflowY: 'auto', paddingRight: '0.5rem' }}>
        {expenses.length === 0 ? (
          <div className="text-center text-muted p-4">No expenses recorded yet.</div>
        ) : (
          expenses.map(expense => (
            <div key={expense.id} className="glass-card flex justify-between items-center" style={{ padding: '1rem' }}>
              <div className="flex-col gap-2">
                <div className="flex items-center gap-2">
                  <span className="font-medium text-body">{expense.title}</span>
                  <span className={`badge ${getCategoryBadgeClass(expense.category)} flex items-center gap-1`} style={{ fontSize: '0.7rem' }}>
                    <Zap size={12} /> {expense.category}
                  </span>
                </div>
                <div className="flex items-center gap-2 text-small text-secondary">
                  <Calendar size={14} /> 
                  <span>{new Date(expense.date).toLocaleDateString()}</span>
                  <span>•</span>
                  <span>Paid by <strong>{getUserName(expense.payerId)}</strong></span>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <span className="heading-3" style={{ fontSize: '1.25rem' }}>${expense.amount.toFixed(2)}</span>
                <button 
                  onClick={() => deleteExpense(expense.id)}
                  className="btn-icon text-muted hover:text-danger"
                  style={{ transition: 'color 0.2s' }}
                >
                  <Trash2 size={18} />
                </button>
              </div>
            </div>
          ))
        )}
      </div>

    </div>
  );
};
