// Central place to read environment configuration. Loaded once via dotenv.
import 'dotenv/config';

export const config = {
    baseURL: process.env.BASE_URL || '',
    apiBaseURL: process.env.API_BASE_URL || '',
    username: process.env.USERNAME || '',
    password: process.env.PASSWORD || '',
    apiToken: process.env.API_TOKEN || '',
};
