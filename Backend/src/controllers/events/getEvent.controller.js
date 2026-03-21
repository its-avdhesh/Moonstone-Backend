const Event = require('../../models/events.model')

const getEvent = async(req, res)=>{
    try {
        const {id} = req.params
        if(!id){
            return res.status(400).json({message: "Kindly Provide The Event id"})
        }
        const event = await Event.findById(id).lean()
        if(!event){
            return res.status(404).json({message: "Event Does not Exist"})
        }
        res.status(200).json({
            eventDetails: `Here is the event details ${event}`
        })
    } catch (error) {
        return res.status(500).json({ message: "Internal server error" })
    }

}

module.exports = getEvent