import React from 'react';
import { useForm } from 'react-hook-form';

interface ProductFormInputs {
  productName: string;
  description: string;
  price: number;
}

const ProductForm: React.FC = () => {
  const { register, handleSubmit, formState: { errors } } = useForm<ProductFormInputs>();

  const onSubmit = (data: ProductFormInputs) => {
    console.log('Product data:', data);
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} aria-label="Product form">
      <div>
        <label htmlFor="productName">Product Name</label>
        <input
          id="productName"
          {...register('productName', { required: 'Product name is required' })}
          aria-invalid={errors.productName ? 'true' : 'false'}
        />
        {errors.productName && <span role="alert">{errors.productName.message}</span>}
      </div>

      <div>
        <label htmlFor="description">Description</label>
        <textarea
          id="description"
          {...register('description', { required: 'Description is required' })}
          aria-invalid={errors.description ? 'true' : 'false'}
        />
        {errors.description && <span role="alert">{errors.description.message}</span>}
      </div>

      <div>
        <label htmlFor="price">Price</label>
        <input
          id="price"
          type="number"
          step="0.01"
          {...register('price', { required: 'Price is required', min: { value: 0, message: 'Price must be positive' } })}
          aria-invalid={errors.price ? 'true' : 'false'}
        />
        {errors.price && <span role="alert">{errors.price.message}</span>}
      </div>

      <button type="submit">Submit</button>
    </form>
  );
};

export default ProductForm;
