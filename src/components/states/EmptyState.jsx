import React from 'react';
import { ArrowRight, Inbox, PackageOpen, ShoppingBag, Users } from 'lucide-react';

const iconMap = { orders: ShoppingBag, products: PackageOpen, customers: Users, default: Inbox };

const EmptyState = ({ title, message, actionLabel, onAction, icon = 'default' }) => {
  const Icon = iconMap[icon] || iconMap.default;
  return (
    <div className="rounded-xl border border-gray-200 bg-white p-10 text-center">
      <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-blue-50 text-blue-600"><Icon size={23} /></div>
      <h2 className="text-base font-bold text-gray-800">{title}</h2>
      <p className="mx-auto mt-2 max-w-md text-sm text-gray-500">{message}</p>
      {actionLabel && onAction && (
        <button onClick={onAction} className="mt-5 inline-flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-blue-700">
          {actionLabel} <ArrowRight size={15} />
        </button>
      )}
    </div>
  );
};

export default EmptyState;
