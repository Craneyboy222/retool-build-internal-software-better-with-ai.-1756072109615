/* Validation types */

/**
 * Validation result structure.
 */
export interface ValidationResult {
    isValid: boolean;
    errors: string[];
}

/**
 * Function type for validating input data.
 */
export type Validator<T> = (input: T) => ValidationResult;
