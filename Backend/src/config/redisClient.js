const redis = require('ioredis')

if (process.env.NODE_ENV === 'test') {
    module.exports = {
        get: async () => null,
        set: async () => null,
        del: async () => null,
        on: () => {}
    }
} else {
    const client = new redis(process.env.REDIS_URL || 'redis://localhost:6379')

    client.on('error', (err) => {
        console.log('Redis connection error (Redis may not be running):', err.message)
    })

    client.on('connect', () => {
        console.log('Redis connected successfully')
    })

    module.exports = client
}