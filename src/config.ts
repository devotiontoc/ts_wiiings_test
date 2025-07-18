/**
 * Defines the default role assigned to newly created users.
 * Valid roles are 'admin' and 'viewer'.
 */
export const DEFAULT_USER_ROLE = 'viewer';

/**
 * Defines settings for external API integrations.
 */
export const API_SETTINGS = {
    timeout: 5000,
    apiKeySchema: 'service-key-[a-z0-9]{16}',
};