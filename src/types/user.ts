/* User types */

/**
 * User roles within the application.
 */
export type UserRole = 'admin' | 'editor' | 'viewer';

/**
 * User data type definition.
 */
export interface User {
    id: string;
    name: string;
    email: string;
    password: string;
    role: UserRole;
}
