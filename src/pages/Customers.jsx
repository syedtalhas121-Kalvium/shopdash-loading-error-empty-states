import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useCustomers } from '../hooks/useCustomers';
import CustomerRow from '../components/CustomerRow';
import { EmptyState, ErrorMessage, SkeletonCard } from '../components/states';

const Customers = () => {
  const navigate = useNavigate();
  const { data: customers, isLoading, error, refetch } = useCustomers();

  return (
    <div className="p-8">
      <h1 className="text-2xl font-bold text-gray-800 mb-6 tracking-tight">Customer Management</h1>
      {isLoading && (
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden" aria-label="Loading customers">
          <table className="min-w-full"><tbody><SkeletonCard variant="table" count={4} /></tbody></table>
        </div>
      )}
      {!isLoading && error && <ErrorMessage message="We couldn’t load your customers. Check your connection and try again." onRetry={refetch} />}
      {!isLoading && !error && customers?.length === 0 && (
        <EmptyState icon="customers" title="No customers yet" message="Customers will appear here after their first completed order." actionLabel="View orders" onAction={() => navigate('/orders')} />
      )}
      {!isLoading && !error && customers?.length > 0 && (
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
          <table className="min-w-full divide-y divide-gray-100">
            <thead className="bg-gray-50 capitalize"><tr>
              <th className="px-6 py-3 text-left text-xs font-bold text-gray-500 uppercase tracking-wider">Customer</th>
              <th className="px-6 py-3 text-left text-xs font-bold text-gray-500 uppercase tracking-wider">Order History</th>
              <th className="px-6 py-3 text-left text-xs font-bold text-gray-500 uppercase tracking-wider">Total Value</th>
              <th className="px-6 py-3 text-right text-xs font-bold text-gray-500 uppercase tracking-wider">Details</th>
            </tr></thead>
            <tbody className="bg-white divide-y divide-gray-100">{customers.map(customer => <CustomerRow key={customer.id} customer={customer} />)}</tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default Customers;
