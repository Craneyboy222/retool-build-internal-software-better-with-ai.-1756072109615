import { useState } from 'react';

export function useForm(initialState: any) {
  const [formState, setFormState] = useState(initialState);

  function handleChange(event: React.ChangeEvent<HTMLInputElement>) {
    const { name, value } = event.target;
    setFormState((prevState: any) => ({ ...prevState, [name]: value }));
  }

  return { formState, handleChange };
}