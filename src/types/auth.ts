/* Authentication types */

/**
 * Payload for login request.
 */
export interface LoginPayload {
    email: string;
    password: string;
}

/**
 * Response from the login request.
 */
export interface LoginResponse {
    token: string;
    user: User;
}

/**
 * Payload for registration request.
 */
export interface RegisterPayload {
    name: string;
    email: string;
    password: string;
}

/**
 * Response from the registration request.
 */
export interface RegisterResponse {
    token: string;
    user: User;
}
