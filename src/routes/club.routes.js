const express = require('express')
const Router = express.Router()

const { requireMaster, requireClubAdmin } = require('../middleware/rbac.middleware')
const addClub = require('../controllers/club/addClub.controller')
const removeClub = require('../controllers/club/removeClub.controller')
const getClubs = require('../controllers/club/getClub.controller')

// Private
Router.post('/',requireMaster ,addClub)
Router.delete('/:id',requireMaster ,removeClub)

// Public
Router.get('/',getClubs)




module.exports = Router 