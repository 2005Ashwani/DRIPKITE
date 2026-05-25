const redis = require("redis");
require('dotenv').config();

console.log("Redis Configuration:");
console.log("Host:", process.env.REDIS_HOST);
console.log("Port: 18669");
console.log("Username: default");
console.log("Password:", process.env.REDIS_PASSWORD ? "Set" : "Not set");
console.log("\n");

const testClient = redis.createClient({
    username: 'default',
    password: process.env.REDIS_PASSWORD,
    socket: {
        host: process.env.REDIS_HOST,
        port: 18669,
        tls: true,
        connectTimeout: 10000,
        reconnectStrategy: () => false
    },
    commandTimeout: 5000
});

testClient.on('error', (err) => {
    console.error('Connection Error:', err.message);
    console.error('Error Code:', err.code);
    process.exit(1);
});

testClient.on('connect', () => {
    console.log('✓ Successfully connected to Redis');
});

testClient.on('ready', () => {
    console.log('✓ Redis client is ready');
});

testClient.on('reconnecting', () => {
    console.log('Attempting to reconnect...');
});

console.log("Attempting to connect...");
testClient.connect().catch((err) => {
    console.error('Connection failed:', err.message);
    process.exit(1);
});
