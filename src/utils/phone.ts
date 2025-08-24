import phone from 'phone';

export const validatePhoneNumber = (number: string, country: string) => phone(number, { country }).isValid;