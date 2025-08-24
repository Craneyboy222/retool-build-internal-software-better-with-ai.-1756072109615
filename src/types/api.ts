/* API types */

/**
 * API response structure.
 */
export interface ApiResponse<T> {
    success: boolean;
    message: string;
    data: T;
}

/**
 * Generic API error response.
 */
export interface ApiError {
    error: string;
    details?: string;
}
