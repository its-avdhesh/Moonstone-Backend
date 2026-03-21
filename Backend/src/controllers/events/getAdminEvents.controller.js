const Events = require('../../models/events.model')

const getAdminEvents = async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1
    const limit = parseInt(req.query.limit) || 10
    const skip = (page - 1) * limit

    let filter = {}

    if (req.admin.role === 'club') {
      filter.clubId = req.admin.clubId
    }
    const events = await Events.find({ clubId: req.admin.clubId }).lean().skip(skip).limit(limit).sort({ date: 1 })
    const total = await Events.countDocuments(filter)

    return res.status(200).json({
      events,
      page,
      limit,
      total,
      totalPages: Math.ceil(total / limit)
    })

  } catch (error) {
    return res.status(500).json({ message: "Internal server error" })
  }
}

module.exports = getAdminEvents