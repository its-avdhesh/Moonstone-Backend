const Event = require('../../models/events.model')
const redisClient = require('../../config/redisClient')

const deleteEvent = async(req,res) =>{
    try {
        const {id} = req.params
        if(!id){
            return res.status(409).json({message: "Kinldy provide the Event to delete"})
        }
        const event = await Event.findById(id)
        if(!event){
            return res.status(409).json({message: "Kinldy provide the Event to delete"})
        }
        if (req.admin.role === 'club' && 
            event.clubId.toString() !== req.admin.clubId.toString()) {
            return res.status(403).json({ message: "Access denied" })
        }
        await Event.findByIdAndDelete(id)
        const keys = await redisClient.keys('events:*')
if (keys.length > 0) await redisClient.del(keys)
        return res.status(200).json({ message: "Event deleted" })
    } catch (error) {
         return res.status(500).json({ message: "Internal server error" })
    }

}

module.exports = deleteEvent