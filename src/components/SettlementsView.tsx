import React from 'react';
import { useExpense } from '../context/ExpenseContext';
import { ArrowRight, CheckCircle2 } from 'lucide-react';

export const SettlementsView: React.FC = () => {
  const { settlements, users } = useExpense();

  const getUser = (id: string) => users.find(u => u.id === id);

  return (
    <div className="glass-panel" style={{ padding: '1.5rem' }}>
      <h2 className="heading-3 mb-4" style={{ marginBottom: '1.5rem' }}>Who Owes Whom?</h2>

      {settlements.length === 0 ? (
        <div className="text-center p-4">
          <CheckCircle2 size={48} className="text-success mb-2" style={{ margin: '0 auto', opacity: 0.8 }} />
          <p className="text-muted">Everyone is settled up!</p>
        </div>
      ) : (
        <div className="flex-col gap-4">
          {settlements.map((settlement, idx) => {
            const debtor = getUser(settlement.fromId);
            const creditor = getUser(settlement.toId);
            
            if (!debtor || !creditor) return null;

            return (
              <div key={idx} className="glass-card flex items-center justify-between" style={{ padding: '1rem' }}>
                <div className="flex items-center gap-3">
                   <img src={debtor.avatarUrl} alt={debtor.name} style={{ width: '36px', height: '36px', borderRadius: '50%', border: '2px solid var(--danger)' }} />
                   <div>
                     <p className="font-medium text-body">{debtor.name}</p>
                     <p className="text-small text-danger">Owes</p>
                   </div>
                </div>

                <ArrowRight className="text-muted" />

                <div className="flex items-center gap-3 text-right flex-row-reverse">
                   <img src={creditor.avatarUrl} alt={creditor.name} style={{ width: '36px', height: '36px', borderRadius: '50%', border: '2px solid var(--success)' }} />
                   <div>
                     <p className="font-medium text-body">{creditor.name}</p>
                     <p className="text-small text-success">Receives</p>
                   </div>
                </div>

                <div className="heading-3 text-gradient">
                  ${settlement.amount.toFixed(2)}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};
