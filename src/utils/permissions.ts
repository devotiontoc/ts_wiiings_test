import { User } from '../services/database';

/**
 * The single, authoritative function for checking if a user has admin rights.
 * @param user The user object to check.
 * @returns True if the user is an admin, false otherwise.
 */
export function hasAdminAccess(user: User): boolean {
    return user.role === 'admin';
}