const express = require('express')
const Router = express.Router()

const { requireMaster, requireClubAdmin } = require('../middleware/rbac.middleware')

const createClubAdmin = require('../controllers/clubAdmin/createClubAdmin.controller')
const removeClubAdmin = require('../controllers/clubAdmin/removeClubAdmin.controller')


// Private
Router.post('/create',requireMaster, createClubAdmin)
Router.delete('/:id',requireMaster, removeClubAdmin)


module.exports = Router

