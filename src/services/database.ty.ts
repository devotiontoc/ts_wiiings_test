export interface User {
    id: string;
    name: string;
    email: string;
    role: 'admin' | 'viewer';
}

// In-memory store to act as a mock database
const users: User[] = [
    { id: '1', name: 'Alice', email: 'alice@example.com', role: 'admin' },
    { id: '2', name: 'Bob', email: 'bob@example.com', role: 'viewer' },
];

export const db = {
    findUserById: async (id: string): Promise<User | undefined> => {
        console.log(`Searching for user with id: ${id}`);
        return users.find((user) => user.id === id);
    },
};