const Event = require('../../models/events.model')
const redisClient = require('../../config/redisClient')
const imagekit = require('../../services/storage.service')
const logger = require('../../config/logger')

const addEvent = async(req,res) =>{
    try {
        if (!req.file) {
            return res.status(400).json({ message: "Please provide an image" });
          }
          
    const uploadResponse = await imagekit.upload({
        file: req.file.buffer,
        fileName: req.file.originalname,
        folder: '/events'
    })
    const image = uploadResponse.url;
        
        const clubId = req.admin.role === 'master' 
        ? req.body.clubId 
        : req.admin.clubId
        
        const event = await Event.create({...req.body, clubId, image})
        
        // Clear Redis cache if available
        try {
            const keys = await redisClient.keys('events:*')
            if (keys.length > 0) await redisClient.del(keys)
        } catch (redisError) {
            logger.warn("Redis cache clear failed:", redisError.message);
        }
        
        logger.info(`Event created: ${event.title} by admin ${req.admin.id}`);
        return res.status(201).json({ message: "Event created", event })
    } catch (error) {
        logger.error("Event creation error:", error);
        return res.status(500).json({ message: "Internal server error", error: error.message })
        
    }

}

module.exports = addEvent