const express = require('express')
const router = express.Router()

const { requireMaster, requireClubAdmin } = require('../middleware/rbac.middleware')
const upload = require('../middleware/upload.middleware')

const getEvents = require('../controllers/events/getEvents.controller')
const getAdminEvents = require('../controllers/events/getAdminEvents.controller')
const getEvent = require('../controllers/events/getEvent.controller')
const addEvent = require('../controllers/events/addEvent.controller')
const updateEvent = require('../controllers/events/updateEvent.controller')
const deleteEvent = require('../controllers/events/deleteEvent.controller')

// Public
router.get('/', getEvents)
router.get('/admin', requireClubAdmin, getAdminEvents)
router.get('/:id', getEvent)

// Private
router.post('/', requireClubAdmin, upload.single('image'), addEvent)
router.put('/:id', requireClubAdmin, upload.single('image'), updateEvent)
router.delete('/:id', requireClubAdmin, deleteEvent)

module.exports = router