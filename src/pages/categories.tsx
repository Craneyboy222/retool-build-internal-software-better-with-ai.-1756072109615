import { useEffect, useState } from 'react';
import axios from 'axios';
import { CategoryList } from '../components/CategoryList';
import { Spinner } from '../components/Spinner';
import { Error } from '../components/Error';

const CategoriesPage = () => {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    axios.get('/api/categories')
      .then(response => {
        setCategories(response.data);
        setLoading(false);
      })
      .catch(err => {
        setError(err);
        setLoading(false);
      });
  }, []);

  if (loading) return <Spinner />;
  if (error) return <Error message="Failed to load categories." />;

  return (
    <div className="container mx-auto p-4">
      <h1 className="text-2xl font-bold mb-4">Categories</h1>
      <CategoryList categories={categories} />
    </div>
  );
};

export default CategoriesPage;