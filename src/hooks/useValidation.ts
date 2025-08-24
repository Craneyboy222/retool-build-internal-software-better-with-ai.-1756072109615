import { useState } from 'react';

interface ValidationResult {
  isValid: boolean;
  errors: string[];
}

export const useValidation = (validationRules: any) => {
  const [errors, setErrors] = useState<string[]>([]);

  const validate = (values: any): ValidationResult => {
    const validationErrors: string[] = [];
    Object.keys(validationRules).forEach((field) => {
      const rule = validationRules[field];
      if (!rule.validate(values[field])) {
        validationErrors.push(rule.message);
      }
    });
    setErrors(validationErrors);
    return { isValid: validationErrors.length === 0, errors: validationErrors };
  };

  return { validate, errors };
};