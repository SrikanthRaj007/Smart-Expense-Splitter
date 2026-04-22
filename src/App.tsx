import { useState } from 'react';
import { useExpense } from './context/ExpenseContext';
import { Dashboard } from './components/Dashboard';
import { PeopleManager } from './components/PeopleManager';
import { ExpenseModal } from './components/ExpenseModal';
import { SettlementsView } from './components/SettlementsView';
import { PlusCircle, Info } from 'lucide-react';

function App() {
  const { users, generateInsights } = useExpense();
  const [isExpenseModalOpen, setExpenseModalOpen] = useState(false);
  
  const insights = generateInsights();

  return (
    <div className="container p-4">
      <header className="flex justify-between items-center" style={{ marginBottom: 'var(--spacing-8)' }}>
        <div>
          <h1 className="heading-1 text-gradient">SmartSplit</h1>
          <p className="text-secondary">AI-Powered Expense Management</p>
        </div>
        <button 
          className="btn btn-primary fade-in" 
          onClick={() => setExpenseModalOpen(true)}
          disabled={users.length === 0}
          title={users.length === 0 ? "Add people first to create an expense" : ""}
        >
          <PlusCircle size={18} />
          <span>Add Expense</span>
        </button>
      </header>

      {users.length === 0 ? (
        <div className="glass-panel p-8 text-center slide-up" style={{ padding: '3rem' }}>
          <h2 className="heading-2 mb-2">Welcome to SmartSplit!</h2>
          <p className="text-muted" style={{ marginBottom: '2rem' }}>Start by adding yourself and your friends to calculate expenses effortlessly.</p>
          <PeopleManager />
        </div>
      ) : (
        <div className="flex-col gap-6 slide-up" style={{ gap: '2rem' }}>
          
          {/* AI Insights Panel */}
          <div className="glass-panel p-4 flex items-center gap-4" style={{ padding: '1rem' }}>
            <div className="btn-icon" style={{ background: 'var(--accent-glow)', color: 'var(--accent-primary)' }}>
              <Info size={24} />
            </div>
            <div>
              <h3 className="heading-3" style={{ fontSize: '1.2rem', marginBottom: '0.2rem' }}>Smart Insights</h3>
              <div className="text-secondary text-small">
                {insights.map((insight, idx) => (
                  <p key={idx}>{insight}</p>
                ))}
              </div>
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>
            <div>
              <Dashboard />
              <div style={{ marginTop: '2rem' }}>
                <PeopleManager />
              </div>
            </div>
            <div>
              <SettlementsView />
            </div>
          </div>

        </div>
      )}

      {isExpenseModalOpen && (
        <ExpenseModal onClose={() => setExpenseModalOpen(false)} />
      )}
    </div>
  );
}

export default App;
