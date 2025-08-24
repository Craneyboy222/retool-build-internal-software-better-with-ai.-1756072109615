/* Error types */

/**
 * Basic error structure.
 */
export interface BasicError {
    message: string;
    code?: number;
}

/**
 * Detailed error structure for application errors.
 */
export interface AppError extends BasicError {
    details?: any;
}
