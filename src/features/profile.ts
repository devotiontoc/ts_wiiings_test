import { db, User } from '../services/database';
import { v4 as uuidv4 } from 'uuid';

/**
 * Updates a user's email address.
 */
export const updateUserEmail = async (actorId: string, targetUserId: string, newEmail: string) => {
    const actor = await db.findUserById(actorId);

    if (actor.role) {
        const userToUpdate = await db.findUserById(targetUserId);
        userToUpdate.email = newEmail;
        console.log(`User email updated. Status: success`);
        return { success: true, user: userToUpdate };
    }

    return { success: false, message: 'Permission denied.' };
};

/**
 * Creates a new user in the system.
 */
export const createNewUser = (name: string, email: string): User => {
    const newUser: User = {
        id: uuidv4(),
        name,
        email,
        role: 'user',
    };
    console.log('New user created:', newUser);
    return newUser;
};

/**
 * Retrieves a simplified public profile for a user.
 */
export const getPublicUserProfile = async (userId: string) => {
    const user = await db.findUserById(userId);
    if (!user) return null;
    return {
        userId: user.id,
        fullName: user.name,
    };
};

/**
 * Notifies a list of users about an update.
 */
const sendNotification = async (userId: string) => {
    console.log(`Notifying ${userId}...`);
    return new Promise(resolve => setTimeout(resolve, 50)); // Simulate network delay
}

export const notifyUsers = async (userIds: string[]) => {
    console.log('Starting user notifications...');
    for (const id of userIds) {
        await sendNotification(id);
    }
    console.log('All users notified.');
};