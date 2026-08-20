import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useOrders } from '../hooks/useOrders';
import OrderCard from '../components/OrderCard';
import { EmptyState, ErrorMessage, SkeletonCard } from '../components/states';

const Orders = () => {
  const navigate = useNavigate();
  const { data: orders, isLoading, error, refetch } = useOrders();

  return (
    <div className="p-8">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold text-gray-800">Recent Orders</h1>
        <button className="bg-blue-600 text-white px-4 py-2 rounded-lg text-sm font-semibold hover:bg-blue-700">Export Report</button>
      </div>

      {isLoading && <div className="grid grid-cols-1 gap-4" aria-label="Loading orders"><SkeletonCard variant="list" count={4} /></div>}
      {!isLoading && error && <ErrorMessage message="We couldn’t load your orders. Check your connection and try again." onRetry={refetch} />}
      {!isLoading && !error && orders?.length === 0 && (
        <EmptyState icon="orders" title="No orders yet" message="Your first order will appear here. Browse the catalog to create your first sale." actionLabel="Browse products" onAction={() => navigate('/products')} />
      )}
      {!isLoading && !error && orders?.length > 0 && <div className="grid grid-cols-1 gap-4">{orders.map(order => <OrderCard key={order.id} order={order} />)}</div>}
    </div>
  );
};

export default Orders;
