import * as yup from 'yup';

export const userSchema = yup.object().shape({
  name: yup.string().required(),
  email: yup.string().email().required(),
  password: yup.string().min(8).required(),
  role: yup.string().oneOf(['admin', 'user']).required()
});

export const projectSchema = yup.object().shape({
  name: yup.string().required(),
  description: yup.string().required(),
  owner_id: yup.number().required()
});

// Add more schemas as needed
