import { useRouter } from 'next/router';
import { useEffect, useState } from 'react';
import axios from 'axios';
import { OrderDetails } from '../../components/OrderDetails';
import { Spinner } from '../../components/Spinner';
import { Error } from '../../components/Error';

const OrderDetailPage = () => {
  const router = useRouter();
  const { id } = router.query;
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (id) {
      axios.get(`/api/orders/${id}`)
        .then(response => {
          setOrder(response.data);
          setLoading(false);
        })
        .catch(err => {
          setError(err);
          setLoading(false);
        });
    }
  }, [id]);

  if (loading) return <Spinner />;
  if (error) return <Error message="Failed to load order details." />;

  return (
    <div className="container mx-auto p-4">
      <h1 className="text-2xl font-bold mb-4">Order Details</h1>
      {order ? <OrderDetails order={order} /> : <div>No order found.</div>}
    </div>
  );
};

export default OrderDetailPage;