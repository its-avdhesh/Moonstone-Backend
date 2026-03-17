const Event = require('../../models/events.model')
const Registration = require('../../models/registration.model')
const Club = require('../../models/club.model')
const Sponsor = require('../../models/sponsers.model')
const logger = require('../../config/logger')

const getDashboardStats = async (req, res) => {
    try {
        const { role, clubId } = req.admin;

        let eventFilter = {};
        let registrationFilter = {};
        
        // For club admins, get their club's events first
        if (role === 'club') {
            const clubEvents = await Event.find({ clubId }).select('_id').lean();
            const eventIds = clubEvents.map(e => e._id);
            eventFilter = { clubId };
            registrationFilter = { eventId: { $in: eventIds } };
        }

        // Get counts based on admin role
        const [
            totalEvents,
            totalRegistrations,
            totalClubs,
            totalSponsors,
            pendingRegistrations,
            approvedRegistrations,
            rejectedRegistrations
        ] = await Promise.all([
            // Events count
            Event.countDocuments(role === 'master' ? {} : eventFilter),
            
            // Registrations count
            role === 'master' 
                ? Registration.countDocuments({})
                : Registration.countDocuments(registrationFilter),
            
            // Clubs count (only for master)
            role === 'master' ? Club.countDocuments() : 0,
            
            // Sponsors count (only for master)
            role === 'master' ? Sponsor.countDocuments() : 0,
            
            // Registration status counts
            role === 'master'
                ? Registration.countDocuments({ status: 'pending' })
                : Registration.countDocuments({ ...registrationFilter, status: 'pending' }),
            
            role === 'master'
                ? Registration.countDocuments({ status: 'approved' })
                : Registration.countDocuments({ ...registrationFilter, status: 'approved' }),
            
            role === 'master'
                ? Registration.countDocuments({ status: 'rejected' })
                : Registration.countDocuments({ ...registrationFilter, status: 'rejected' })
        ]);

        const stats = role === 'master' 
            ? {
                totalEvents,
                totalRegistrations,
                totalClubs,
                totalSponsors,
                pendingRegistrations,
                approvedRegistrations,
                rejectedRegistrations
            }
            : {
                totalEvents,
                totalRegistrations,
                pendingRegistrations,
                approvedRegistrations,
                rejectedRegistrations
            };

        logger.info(`Dashboard stats retrieved for ${role} admin: ${req.admin.id}`);
        return res.status(200).json({
            message: "Dashboard stats retrieved successfully",
            stats
        });

    } catch (error) {
        logger.error("Dashboard stats error:", error);
        return res.status(500).json({ 
            message: "Internal server error",
            error: error.message 
        });
    }
};

module.exports = getDashboardStats;
