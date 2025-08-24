import React from 'react';
import { useForm } from 'react-hook-form';

interface FilterFormInputs {
  filter: string;
}

const FilterForm: React.FC = () => {
  const { register, handleSubmit, formState: { errors } } = useForm<FilterFormInputs>();

  const onSubmit = (data: FilterFormInputs) => {
    console.log('Filter data:', data);
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} aria-label="Filter form">
      <div>
        <label htmlFor="filter">Filter</label>
        <input
          id="filter"
          {...register('filter', { required: 'Filter is required' })}
          aria-invalid={errors.filter ? 'true' : 'false'}
        />
        {errors.filter && <span role="alert">{errors.filter.message}</span>}
      </div>
      <button type="submit">Apply Filter</button>
    </form>
  );
};

export default FilterForm;
