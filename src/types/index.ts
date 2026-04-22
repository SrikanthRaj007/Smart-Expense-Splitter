export type User = {
  id: string;
  name: string;
  avatarUrl?: string;
};

export type SplitMethod = 'EQUAL' | 'CUSTOM';

export type SplitDetail = {
  userId: string;
  amount: number;
};

export type Expense = {
  id: string;
  title: string;
  amount: number;
  payerId: string;
  date: string;
  category: string;
  splitMethod: SplitMethod;
  splits: SplitDetail[];
};

export type Settlement = {
  fromId: string;
  toId: string;
  amount: number;
};
