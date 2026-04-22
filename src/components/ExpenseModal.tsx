import React, { useState } from 'react';
import { useExpense } from '../context/ExpenseContext';
import { X, Split, Bot } from 'lucide-react';
import type { SplitMethod, SplitDetail } from '../types';

export const ExpenseModal: React.FC<{ onClose: () => void }> = ({ onClose }) => {
  const { users, addExpense } = useExpense();
  
  const [title, setTitle] = useState('');
  const [amount, setAmount] = useState<number | ''>('');
  const [payerId, setPayerId] = useState(users[0]?.id || '');
  const [splitMethod, setSplitMethod] = useState<SplitMethod>('EQUAL');
  
  const [involvedUsers, setInvolvedUsers] = useState<Set<string>>(new Set(users.map(u => u.id)));
  const [customAmounts, setCustomAmounts] = useState<Record<string, number>>({});

  const isAmountValid = typeof amount === 'number' && amount > 0;
  
  const toggleInvolved = (id: string) => {
    const next = new Set(involvedUsers);
    if (next.has(id)) next.delete(id);
    else next.add(id);
    setInvolvedUsers(next);
  };

  const calculateCustomTotal = () => {
    return Object.values(customAmounts).reduce((a, b) => a + b, 0);
  };

  const handleCustomAmountChange = (id: string, val: string) => {
    const num = parseFloat(val);
    setCustomAmounts(prev => ({
      ...prev,
      [id]: isNaN(num) ? 0 : num
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title || !isAmountValid || involvedUsers.size === 0) return;

    let splits: SplitDetail[] = [];
    
    if (splitMethod === 'EQUAL') {
      const splitAmount = amount / involvedUsers.size;
      Array.from(involvedUsers).forEach(uid => {
        splits.push({ userId: uid, amount: splitAmount });
      });
    } else {
      if (Math.abs(calculateCustomTotal() - amount) > 0.01) {
        alert("Custom amounts must exactly add up to the total amount.");
        return;
      }
      Array.from(involvedUsers).forEach(uid => {
        splits.push({ userId: uid, amount: customAmounts[uid] || 0 });
      });
    }

    addExpense({
      title,
      amount,
      payerId,
      splitMethod,
      splits
    });

    onClose();
  };

  return (
    <div style={{
      position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.6)', 
      backdropFilter: 'blur(4px)', zIndex: 'var(--z-modal)',
      display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '1rem'
    }}>
      <div className="glass-panel fade-in" style={{ width: '100%', maxWidth: '500px', padding: '2rem', maxHeight: '90vh', overflowY: 'auto' }}>
        
        <div className="flex justify-between items-center mb-6" style={{ marginBottom: '1.5rem' }}>
          <h2 className="heading-2">Add New Expense</h2>
          <button onClick={onClose} className="btn-icon" style={{ borderRadius: '50%', background: 'rgba(255,255,255,0.1)' }}>
            <X size={20} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="flex-col gap-4">
          <div className="input-group">
            <label className="input-label flex items-center gap-2">
              Description <span title="AI will categorize this automatically!"><Bot size={14} className="text-accent-primary" /></span>
            </label>
            <input 
              type="text" 
              className="input-field" 
              placeholder="e.g. Dinner at Joe's" 
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              autoFocus
            />
          </div>

          <div className="flex gap-4">
            <div className="input-group" style={{ flex: 1 }}>
              <label className="input-label">Amount ($)</label>
              <input 
                type="number" 
                step="0.01" 
                min="0.01"
                className="input-field" 
                placeholder="0.00" 
                value={amount}
                onChange={(e) => setAmount(parseFloat(e.target.value))}
              />
            </div>
            
            <div className="input-group" style={{ flex: 1 }}>
              <label className="input-label">Paid By</label>
              <select 
                className="input-field" 
                value={payerId} 
                onChange={(e) => setPayerId(e.target.value)}
              >
                {users.map(u => <option key={u.id} value={u.id}>{u.name}</option>)}
              </select>
            </div>
          </div>

          <div style={{ marginTop: '1rem', borderTop: '1px solid var(--border-color)', paddingTop: '1rem' }}>
            <div className="flex justify-between items-center" style={{ marginBottom: '1rem' }}>
              <label className="input-label">Split Method</label>
              <div className="flex gap-2 p-1" style={{ background: 'var(--bg-main)', borderRadius: 'var(--border-radius-full)' }}>
                <button 
                  type="button"
                  className={`btn ${splitMethod === 'EQUAL' ? 'btn-primary' : ''}`}
                  style={{ padding: '0.25rem 1rem', background: splitMethod !== 'EQUAL' ? 'transparent' : '' }}
                  onClick={() => setSplitMethod('EQUAL')}
                >Equal</button>
                <button 
                  type="button"
                  className={`btn ${splitMethod === 'CUSTOM' ? 'btn-primary' : ''}`}
                  style={{ padding: '0.25rem 1rem', background: splitMethod !== 'CUSTOM' ? 'transparent' : '' }}
                  onClick={() => setSplitMethod('CUSTOM')}
                >Custom</button>
              </div>
            </div>

            <div className="flex-col gap-2">
              <label className="input-label mb-2">Involved Members</label>
              {users.map(u => (
                <div key={u.id} className="flex justify-between items-center p-2 rounded" style={{ background: 'var(--bg-surface-elevated)', borderRadius: 'var(--border-radius-sm)' }}>
                  <label className="flex items-center gap-3 cursor-pointer">
                    <input 
                      type="checkbox" 
                      checked={involvedUsers.has(u.id)}
                      onChange={() => toggleInvolved(u.id)}
                      style={{ width: '18px', height: '18px', accentColor: 'var(--accent-primary)' }}
                    />
                    <div className="flex items-center gap-2">
                      <img src={u.avatarUrl} alt={u.name} style={{ width: '24px', height: '24px', borderRadius: '50%' }} />
                      <span className="text-body">{u.name}</span>
                    </div>
                  </label>
                  
                  {involvedUsers.has(u.id) && (
                    <div className="text-right">
                      {splitMethod === 'EQUAL' && isAmountValid ? (
                        <span className="text-small text-muted">${(amount / involvedUsers.size).toFixed(2)}</span>
                      ) : splitMethod === 'CUSTOM' ? (
                        <input 
                          type="number" 
                          className="input-field" 
                          style={{ padding: '0.25rem 0.5rem', width: '80px', textAlign: 'right' }} 
                          placeholder="0.00"
                          value={customAmounts[u.id] || ''}
                          onChange={(e) => handleCustomAmountChange(u.id, e.target.value)}
                        />
                      ) : null}
                    </div>
                  )}
                </div>
              ))}
            </div>
            
            {splitMethod === 'CUSTOM' && isAmountValid && (
              <div className="flex justify-between mt-4 text-small">
                <span>Total Assigned:</span>
                <span className={Math.abs(calculateCustomTotal() - amount) > 0.01 ? 'text-danger flex gap-2' : 'text-success flex gap-2'}>
                  ${calculateCustomTotal().toFixed(2)} / ${amount.toFixed(2)}
                </span>
              </div>
            )}

          </div>

          <button 
            type="submit" 
            className="btn btn-primary mt-4" 
            style={{ width: '100%', padding: '0.75rem', marginTop: '1.5rem', fontSize: '1rem' }}
            disabled={!title || !amount || involvedUsers.size === 0}
          >
            <Split size={18} /> Add Expense
          </button>
        </form>

      </div>
    </div>
  );
};
