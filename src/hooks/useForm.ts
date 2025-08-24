import { useState, ChangeEvent } from 'react';

interface FormState {
  [key: string]: any;
}

export const useForm = (initialState: FormState) => {
  const [formValues, setFormValues] = useState<FormState>(initialState);

  const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
    const { name, value } = event.target;
    setFormValues({ ...formValues, [name]: value });
  };

  const resetForm = () => setFormValues(initialState);

  return { formValues, handleChange, resetForm };
};