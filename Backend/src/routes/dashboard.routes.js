const express = require('express')
const router = express.Router()

const { requireMaster, requireClubAdmin } = require('../middleware/rbac.middleware')
const getDashboardStats = require('../controllers/dashboard/dashboard.controller')

// Dashboard stats for both master and club admins
router.get('/stats', requireClubAdmin, getDashboardStats)

module.exports = router
