const Club = require('../../models/club.model')

const getClubs = async (req, res) => {
  try {
    const clubs = await Club.find().lean()
    return res.status(200).json({ clubs })
  } catch (error) {
    return res.status(500).json({ message: "Internal server error" })
  }
}

module.exports = getClubs