import React from 'react';
import { useQuery } from 'react-query';
import { fetchOrders } from '../utils/api';
import LoadingSpinner from '../components/LoadingSpinner';
import ErrorMessage from '../components/ErrorMessage';
import OrderCard from '../components/OrderCard';

const OrdersPage: React.FC = () => {
  const { data, error, isLoading } = useQuery('orders', fetchOrders);

  if (isLoading) return <LoadingSpinner />;
  if (error) return <ErrorMessage message="Failed to load orders" />;

  return (
    <div className="container mx-auto p-4">
      <h1 className="text-2xl font-bold mb-4">Orders</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {data?.map((order) => (
          <OrderCard key={order.id} order={order} />
        ))}
      </div>
    </div>
  );
};

export default OrdersPage;
