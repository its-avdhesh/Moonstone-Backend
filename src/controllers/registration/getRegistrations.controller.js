const Registration = require("../../models/registration.model");
const Event = require("../../models/events.model");

const getRegistrations = async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    const skip = (page - 1) * limit;

    let filter = {};

    if (req.admin.role === "club") {
      const clubEvents = await Event.find({
        clubId: req.admin.clubId,
      }).select("_id");

      const eventIds = clubEvents.map((event) => event._id);

      filter = { eventId: { $in: eventIds } };
    }


    const registrations = await Registration.find(filter).lean()
      .skip(skip)
      .limit(limit);

    const total = await Registration.countDocuments(filter);

    // 4️⃣ Response
    return res.status(200).json({
      registrations,
      page,
      limit,
      total,
      totalPages: Math.ceil(total / limit),
    });
  } catch (error) {
    return res.status(500).json({
      message: "Internal server error",
    });
  }
};

module.exports = getRegistrations;