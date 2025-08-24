import React from 'react';
import { useForm } from 'react-hook-form';

interface OrderFormInputs {
  customerName: string;
  address: string;
  productID: string;
}

const OrderForm: React.FC = () => {
  const { register, handleSubmit, formState: { errors } } = useForm<OrderFormInputs>();

  const onSubmit = (data: OrderFormInputs) => {
    console.log('Order data:', data);
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} aria-label="Order form">
      <div>
        <label htmlFor="customerName">Customer Name</label>
        <input
          id="customerName"
          {...register('customerName', { required: 'Customer name is required' })}
          aria-invalid={errors.customerName ? 'true' : 'false'}
        />
        {errors.customerName && <span role="alert">{errors.customerName.message}</span>}
      </div>

      <div>
        <label htmlFor="address">Address</label>
        <textarea
          id="address"
          {...register('address', { required: 'Address is required' })}
          aria-invalid={errors.address ? 'true' : 'false'}
        />
        {errors.address && <span role="alert">{errors.address.message}</span>}
      </div>

      <div>
        <label htmlFor="productID">Product ID</label>
        <input
          id="productID"
          {...register('productID', { required: 'Product ID is required' })}
          aria-invalid={errors.productID ? 'true' : 'false'}
        />
        {errors.productID && <span role="alert">{errors.productID.message}</span>}
      </div>

      <button type="submit">Place Order</button>
    </form>
  );
};

export default OrderForm;
