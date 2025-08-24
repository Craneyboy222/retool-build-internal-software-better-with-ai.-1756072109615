import React from 'react';
import { useForm } from 'react-hook-form';

interface ProfileFormInputs {
  firstName: string;
  lastName: string;
  email: string;
}

const ProfileForm: React.FC = () => {
  const { register, handleSubmit, formState: { errors } } = useForm<ProfileFormInputs>();

  const onSubmit = (data: ProfileFormInputs) => {
    console.log('Profile data:', data);
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} aria-label="Profile form">
      <div>
        <label htmlFor="firstName">First Name</label>
        <input
          id="firstName"
          {...register('firstName', { required: 'First name is required' })}
          aria-invalid={errors.firstName ? 'true' : 'false'}
        />
        {errors.firstName && <span role="alert">{errors.firstName.message}</span>}
      </div>

      <div>
        <label htmlFor="lastName">Last Name</label>
        <input
          id="lastName"
          {...register('lastName', { required: 'Last name is required' })}
          aria-invalid={errors.lastName ? 'true' : 'false'}
        />
        {errors.lastName && <span role="alert">{errors.lastName.message}</span>}
      </div>

      <div>
        <label htmlFor="email">Email</label>
        <input
          id="email"
          type="email"
          {...register('email', { required: 'Email is required' })}
          aria-invalid={errors.email ? 'true' : 'false'}
        />
        {errors.email && <span role="alert">{errors.email.message}</span>}
      </div>

      <button type="submit">Save</button>
    </form>
  );
};

export default ProfileForm;
