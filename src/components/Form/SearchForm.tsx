import React from 'react';
import { useForm } from 'react-hook-form';

interface SearchFormInputs {
  query: string;
}

const SearchForm: React.FC = () => {
  const { register, handleSubmit, formState: { errors } } = useForm<SearchFormInputs>();

  const onSubmit = (data: SearchFormInputs) => {
    console.log('Search query:', data);
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} aria-label="Search form">
      <div>
        <label htmlFor="query">Search</label>
        <input
          id="query"
          {...register('query', { required: 'Search query is required' })}
          aria-invalid={errors.query ? 'true' : 'false'}
        />
        {errors.query && <span role="alert">{errors.query.message}</span>}
      </div>
      <button type="submit">Search</button>
    </form>
  );
};

export default SearchForm;
