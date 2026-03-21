const express = require('express')
const Router = express.Router()

const { requireMaster, requireClubAdmin } = require('../middleware/rbac.middleware')
const upload = require('../middleware/upload.middleware')

const createSponsor = require('../controllers/sponsors/createSponsor.controller')
const getSponsors = require('../controllers/sponsors/getSponsors.controller')
const updateSponsor = require('../controllers/sponsors/updateSponsor.controller')
const deleteSponsor = require('../controllers/sponsors/deleteSponsor.controller')


// Private
Router.post('/', requireMaster, upload.single('logo'), createSponsor)
Router.get('/', getSponsors)
Router.put('/:id', requireMaster, upload.single('logo'), updateSponsor)
Router.delete('/:id', requireMaster, deleteSponsor)

module.exports = Router