import React from 'react';
import { useRouter } from 'next/router';
import { useQuery } from 'react-query';
import { fetchProductById } from '../../utils/api';
import LoadingSpinner from '../../components/LoadingSpinner';
import ErrorMessage from '../../components/ErrorMessage';

const ProductDetailPage: React.FC = () => {
  const router = useRouter();
  const { id } = router.query;
  const { data, error, isLoading } = useQuery(['product', id], () => fetchProductById(id), {
    enabled: !!id
  });

  if (isLoading) return <LoadingSpinner />;
  if (error) return <ErrorMessage message="Failed to load product details" />;

  return (
    <div className="container mx-auto p-4">
      <h1 className="text-2xl font-bold mb-4">{data.name}</h1>
      <p>{data.description}</p>
    </div>
  );
};

export default ProductDetailPage;
