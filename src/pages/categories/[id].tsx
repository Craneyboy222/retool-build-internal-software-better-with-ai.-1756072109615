import { useRouter } from 'next/router';
import { useEffect, useState } from 'react';
import axios from 'axios';
import { CategoryDetail } from '../../components/CategoryDetail';
import { Spinner } from '../../components/Spinner';
import { Error } from '../../components/Error';

const CategoryDetailPage = () => {
  const router = useRouter();
  const { id } = router.query;
  const [category, setCategory] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (id) {
      axios.get(`/api/categories/${id}`)
        .then(response => {
          setCategory(response.data);
          setLoading(false);
        })
        .catch(err => {
          setError(err);
          setLoading(false);
        });
    }
  }, [id]);

  if (loading) return <Spinner />;
  if (error) return <Error message="Failed to load category details." />;

  return (
    <div className="container mx-auto p-4">
      <h1 className="text-2xl font-bold mb-4">Category Details</h1>
      {category ? <CategoryDetail category={category} /> : <div>No category found.</div>}
    </div>
  );
};

export default CategoryDetailPage;