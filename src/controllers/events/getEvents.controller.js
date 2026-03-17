const Events = require('../../models/events.model')
const redisClient = require('../../config/redisClient')

const getEvents = async (req, res) => {
    try {

        const page = parseInt(req.query.page) || 1
        const limit = parseInt(req.query.limit) || 10
        const skip = (page - 1) * limit

        const cacheKey = `events:page:${page}:limit:${limit}`


        const cachedData = await redisClient.get(cacheKey)
        if (cachedData) {
            return res.status(200).json({
                ...JSON.parse(cachedData),
                message: "Events fetched from cache"
            })
        }

        const events = await Events.find()
            .skip(skip)
            .limit(limit)
            .sort({ date: 1 })
            .lean()

        const total = await Events.countDocuments()

        const response = {
            data: events,
            limit,
            total,
            page,
            totalPages: Math.ceil(total / limit),
        }

        await redisClient.set(
            cacheKey,
            JSON.stringify(response),
            'EX',
            300
        )

        return res.status(200).json(response)

    } catch (error) {
        return res.status(500).json({ message: "Internal server error" })
    }
}

module.exports = getEvents