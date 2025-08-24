import React from 'react';
import { useForm } from 'react-hook-form';
import axios from 'axios';
import { ErrorMessage } from '@hookform/error-message';
import { useRouter } from 'next/router';

interface RegisterFormInputs {
  name: string;
  email: string;
  password: string;
}

const RegisterForm: React.FC = () => {
  const { register, handleSubmit, formState: { errors }, reset } = useForm<RegisterFormInputs>();
  const router = useRouter();

  const onSubmit = async (data: RegisterFormInputs) => {
    try {
      await axios.post('/api/auth/register', data);
      reset();
      router.push('/login');
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} aria-label="Register form">
      <div>
        <label htmlFor="name">Name</label>
        <input
          id="name"
          {...register('name', { required: 'Name is required' })}
          aria-invalid={errors.name ? 'true' : 'false'}
        />
        <ErrorMessage errors={errors} name="name" as="span" />
      </div>

      <div>
        <label htmlFor="email">Email</label>
        <input
          id="email"
          type="email"
          {...register('email', { required: 'Email is required' })}
          aria-invalid={errors.email ? 'true' : 'false'}
        />
        <ErrorMessage errors={errors} name="email" as="span" />
      </div>

      <div>
        <label htmlFor="password">Password</label>
        <input
          id="password"
          type="password"
          {...register('password', { required: 'Password is required', minLength: { value: 6, message: 'Minimum length is 6' } })}
          aria-invalid={errors.password ? 'true' : 'false'}
        />
        <ErrorMessage errors={errors} name="password" as="span" />
      </div>

      <button type="submit">Register</button>
    </form>
  );
};

export default RegisterForm;
