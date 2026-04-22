import React, { useState } from 'react';
import { useExpense } from '../context/ExpenseContext';
import { UserPlus, Trash2 } from 'lucide-react';

export const PeopleManager: React.FC = () => {
  const { users, addUser, removeUser } = useExpense();
  const [name, setName] = useState('');

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    if (name.trim()) {
      addUser(name.trim());
      setName('');
    }
  };

  return (
    <div className="glass-panel" style={{ padding: '1.5rem' }}>
      <h2 className="heading-3 mb-4" style={{ marginBottom: '1rem' }}>Group Members</h2>
      
      <form onSubmit={handleAdd} className="flex gap-2" style={{ marginBottom: '1.5rem' }}>
        <input 
          type="text" 
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Enter name (e.g., Alice)"
          className="input-field"
          style={{ flexGrow: 1 }}
        />
        <button type="submit" className="btn btn-primary" disabled={!name.trim()}>
          <UserPlus size={18} /> Add
        </button>
      </form>

      {users.length > 0 && (
        <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
          {users.map(user => (
            <li key={user.id} className="glass-card flex justify-between items-center" style={{ padding: '0.75rem 1rem' }}>
              <div className="flex items-center gap-4">
                <img src={user.avatarUrl} alt={user.name} style={{ width: '32px', height: '32px', borderRadius: '50%', background: 'var(--bg-surface-elevated)' }} />
                <span className="font-medium text-body">{user.name}</span>
              </div>
              <button 
                onClick={() => removeUser(user.id)}
                className="btn-icon" 
                style={{ color: 'var(--text-muted)' }}
                title="Remove Member"
              >
                <Trash2 size={16} />
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};
