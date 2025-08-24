import { useEffect, useState } from 'react';
import axios from 'axios';
import { ProductList } from '../../components/ProductList';
import { Spinner } from '../../components/Spinner';
import { Error } from '../../components/Error';

const AdminProductsPage = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    axios.get('/api/admin/products')
      .then(response => {
        setProducts(response.data);
        setLoading(false);
      })
      .catch(err => {
        setError(err);
        setLoading(false);
      });
  }, []);

  if (loading) return <Spinner />;
  if (error) return <Error message="Failed to load products." />;

  return (
    <div className="container mx-auto p-4">
      <h1 className="text-2xl font-bold mb-4">Manage Products</h1>
      <ProductList products={products} />
    </div>
  );
};

export default AdminProductsPage;