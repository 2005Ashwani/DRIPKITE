const redis = require("redis");
require('dotenv').config()


const redisClient = redis.createClient({
    username: 'default',
    password: process.env.REDIS_PASSWORD,
    socket: {
        host: process.env.REDIS_HOST,
        port: 14159,
        reconnectStrategy: (retries) => {
            if (retries > 10) {
                console.log('Max reconnection attempts exceeded');
                return new Error('Max retries exceeded');
            }
            return Math.min(retries * 100, 3000);
        }
    }
});

// Error handling
redisClient.on('error', (err) => {
    console.error('Redis Client Error:', err.message);
});

redisClient.on('connect', () => {
    console.log('Successfully connected to Redis');
});

redisClient.on('ready', () => {
    console.log('Redis client is ready');
});

redisClient.on('reconnecting', () => {
    console.log('Attempting to reconnect to Redis...');
});

module.exports = redisClient;