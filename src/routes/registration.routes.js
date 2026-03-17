const express = require('express')
const router = express.Router()

const {registrationLimiter} = require('../middleware/rateLimiter')
const { requireMaster, requireClubAdmin } = require('../middleware/rbac.middleware')
const upload = require('../middleware/upload.middleware')

const addRegistration = require('../controllers/registration/addRegistration.controller')
const getRegistrations = require('../controllers/registration/getRegistrations.controller')
const getRegistration = require('../controllers/registration/getRegistration.controller')
const deleteRegistration = require('../controllers/registration/deleteRegistration.controller')
const getRegistrationStatus = require('../controllers/registration/getRegistrationStatus.controller')
const updateStatus = require('../controllers/registration/updateStatus.controller')



// Public
router.get('/status', getRegistrationStatus)    
router.post('/', registrationLimiter, upload.single('paymentProof'), addRegistration)                              

// Private
router.get('/', requireClubAdmin, getRegistrations)            
router.get('/:id', requireClubAdmin, getRegistration)          
router.put('/:id', requireClubAdmin, updateStatus)       
router.delete('/:id', requireMaster, deleteRegistration)       

module.exports = router     