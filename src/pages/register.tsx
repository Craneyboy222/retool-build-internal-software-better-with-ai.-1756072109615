import React from 'react';
import { useForm } from 'react-hook-form';
import { useRouter } from 'next/router';
import { registerUser } from '../utils/api';
import ErrorMessage from '../components/ErrorMessage';

const RegisterPage: React.FC = () => {
  const { register, handleSubmit, formState: { errors } } = useForm();
  const router = useRouter();

  const onSubmit = async (data) => {
    try {
      await registerUser(data);
      router.push('/login');
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <div className="container mx-auto p-4">
      <h1 className="text-2xl font-bold mb-4">Register</h1>
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <div>
          <label htmlFor="name" className="block">Name</label>
          <input
            id="name"
            {...register('name', { required: 'Name is required' })}
            className="border rounded p-2 w-full"
          />
          {errors.name && <ErrorMessage message={errors.name.message} />}
        </div>
        <div>
          <label htmlFor="email" className="block">Email</label>
          <input
            id="email"
            type="email"
            {...register('email', { required: 'Email is required' })}
            className="border rounded p-2 w-full"
          />
          {errors.email && <ErrorMessage message={errors.email.message} />}
        </div>
        <div>
          <label htmlFor="password" className="block">Password</label>
          <input
            id="password"
            type="password"
            {...register('password', { required: 'Password is required' })}
            className="border rounded p-2 w-full"
          />
          {errors.password && <ErrorMessage message={errors.password.message} />}
        </div>
        <button type="submit" className="bg-blue-500 text-white py-2 px-4 rounded">
          Register
        </button>
      </form>
    </div>
  );
};

export default RegisterPage;
