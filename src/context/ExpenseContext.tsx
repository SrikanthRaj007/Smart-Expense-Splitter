import { createContext, useContext, useState, useEffect } from 'react';
import type { ReactNode } from 'react';
import type { User, Expense, Settlement } from '../types';
import { v4 as uuidv4 } from 'uuid';

type ExpenseContextType = {
  users: User[];
  expenses: Expense[];
  addUser: (name: string) => void;
  removeUser: (id: string) => void;
  addExpense: (expense: Omit<Expense, 'id' | 'date' | 'category'>) => void;
  deleteExpense: (id: string) => void;
  settlements: Settlement[];
  generateInsights: () => string[];
};

const ExpenseContext = createContext<ExpenseContextType | undefined>(undefined);

// Simulated AI Categorizer
const categorizeExpense = (title: string): string => {
  const t = title.toLowerCase();
  if (t.includes('food') || t.includes('dinner') || t.includes('lunch') || t.includes('pizza') || t.includes('burger') || t.includes('restaurant')) return 'Food & Dining';
  if (t.includes('uber') || t.includes('taxi') || t.includes('flight') || t.includes('bus') || t.includes('train')) return 'Transportation';
  if (t.includes('hotel') || t.includes('rent') || t.includes('airbnb') || t.includes('stay')) return 'Accommodation';
  if (t.includes('movie') || t.includes('ticket') || t.includes('concert')) return 'Entertainment';
  return 'General';
};

const calculateSettlements = (users: User[], expenses: Expense[]): Settlement[] => {
  const balances: Record<string, number> = {};
  
  users.forEach(u => balances[u.id] = 0);
  
  expenses.forEach(exp => {
    balances[exp.payerId] = (balances[exp.payerId] || 0) + exp.amount;
    exp.splits.forEach(split => {
      balances[split.userId] = (balances[split.userId] || 0) - split.amount;
    });
  });

  const debtors: { id: string, amount: number }[] = [];
  const creditors: { id: string, amount: number }[] = [];

  Object.keys(balances).forEach(id => {
    if (balances[id] < -0.01) debtors.push({ id, amount: -balances[id] });
    else if (balances[id] > 0.01) creditors.push({ id, amount: balances[id] });
  });

  debtors.sort((a, b) => b.amount - a.amount);
  creditors.sort((a, b) => b.amount - a.amount);

  const settlements: Settlement[] = [];
  
  let d = 0;
  let c = 0;

  while(d < debtors.length && c < creditors.length) {
    const debtor = debtors[d];
    const creditor = creditors[c];
    
    const amount = Math.min(debtor.amount, creditor.amount);
    
    settlements.push({
      fromId: debtor.id,
      toId: creditor.id,
      amount: Math.round(amount * 100) / 100
    });
    
    debtor.amount -= amount;
    creditor.amount -= amount;
    
    if (debtor.amount < 0.01) d++;
    if (creditor.amount < 0.01) c++;
  }

  return settlements;
};

export const ExpenseProvider: React.FC<{children: ReactNode}> = ({ children }) => {
  const [users, setUsers] = useState<User[]>([]);
  const [expenses, setExpenses] = useState<Expense[]>([]);
  const [settlements, setSettlements] = useState<Settlement[]>([]);

  // Load from local storage
  useEffect(() => {
    const savedUsers = localStorage.getItem('smart-split-users');
    const savedExpenses = localStorage.getItem('smart-split-expenses');
    if (savedUsers) setUsers(JSON.parse(savedUsers));
    if (savedExpenses) setExpenses(JSON.parse(savedExpenses));
  }, []);

  // Save to local storage
  useEffect(() => {
    localStorage.setItem('smart-split-users', JSON.stringify(users));
    localStorage.setItem('smart-split-expenses', JSON.stringify(expenses));
    setSettlements(calculateSettlements(users, expenses));
  }, [users, expenses]);

  const addUser = (name: string) => {
    const newUser: User = { id: uuidv4(), name, avatarUrl: `https://api.dicebear.com/7.x/notionists/svg?seed=${name}` };
    setUsers(prev => [...prev, newUser]);
  };

  const removeUser = (id: string) => {
    setUsers(prev => prev.filter(u => u.id !== id));
    // Optionally handle removing them from expenses or prevent if they are involved
  };

  const addExpense = (newExp: Omit<Expense, 'id' | 'date' | 'category'>) => {
    const expense: Expense = {
      ...newExp,
      id: uuidv4(),
      date: new Date().toISOString(),
      category: categorizeExpense(newExp.title)
    };
    setExpenses(prev => [...prev, expense]);
  };
  
  const deleteExpense = (id: string) => {
    setExpenses(prev => prev.filter(e => e.id !== id));
  };

  const generateInsights = () => {
    const insights: string[] = [];
    if (expenses.length === 0) return ['Add some expenses to see AI insights.'];
    
    const categoryTotals: Record<string, number> = {};
    let total = 0;
    expenses.forEach(e => {
      categoryTotals[e.category] = (categoryTotals[e.category] || 0) + e.amount;
      total += e.amount;
    });

    const maxCategory = Object.keys(categoryTotals).reduce((a, b) => categoryTotals[a] > categoryTotals[b] ? a : b, '');
    if (maxCategory) {
      const percentage = Math.round((categoryTotals[maxCategory] / total) * 100);
      insights.push(`🤖 You are spending heavily on ${maxCategory} (${percentage}% of total).`);
    }

    if (total > 500) {
      insights.push(`⚠️ Your group's total spending is getting high ($${total.toFixed(2)}).`);
    }
    
    if (expenses.length > 5) {
      insights.push(`💡 Great job logging expenses! You've successfully tracked ${expenses.length} activities.`);
    }

    return insights.length ? insights : ['Everything looks balanced.'];
  };

  return (
    <ExpenseContext.Provider value={{ users, expenses, addUser, removeUser, addExpense, deleteExpense, settlements, generateInsights }}>
      {children}
    </ExpenseContext.Provider>
  );
};

export const useExpense = () => {
  const context = useContext(ExpenseContext);
  if (context === undefined) {
    throw new Error('useExpense must be used within an ExpenseProvider');
  }
  return context;
};
