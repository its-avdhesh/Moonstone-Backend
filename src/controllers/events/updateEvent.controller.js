const Event = require("../../models/events.model");
const redisClient = require('../../config/redisClient')

const updateEvent = async (req, res) => {
  try {
    const { id } = req.params;
    const updates = req.body;
    if (!id) {
      return res.status(400).json({
        message: "Kinldy Provide The Events",
      });
    }
    const event = await Event.findById(id)
    if (!event) {
      return res.status(404).json({ message: "The Event Does not Exist" });
    }
    if (
      (req.admin.role === "club" &&
      event.clubId.toString() !== req.admin.clubId.toString())
    ) {
      return res.status(403).json({ message: "Access denied" });
    }
    const updatedEvent = await Event.findByIdAndUpdate(
      id,
      { $set: updates },
      { new: true, runValidators: true }
    );
    const keys = await redisClient.keys('events:*')
    if (keys.length > 0) await redisClient.del(keys)
    return res.status(200).json({ message: "Event has been udated", updatedEvent});
  } catch (error) {
    return res.status(500).json({ message: "Internal server error" });
  }
};

module.exports = updateEvent;
