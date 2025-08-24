import { useEffect, useState } from 'react';
import axios from 'axios';
import { OrderList } from '../../components/OrderList';
import { Spinner } from '../../components/Spinner';
import { Error } from '../../components/Error';

const AdminOrdersPage = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    axios.get('/api/admin/orders')
      .then(response => {
        setOrders(response.data);
        setLoading(false);
      })
      .catch(err => {
        setError(err);
        setLoading(false);
      });
  }, []);

  if (loading) return <Spinner />;
  if (error) return <Error message="Failed to load orders." />;

  return (
    <div className="container mx-auto p-4">
      <h1 className="text-2xl font-bold mb-4">Manage Orders</h1>
      <OrderList orders={orders} />
    </div>
  );
};

export default AdminOrdersPage;