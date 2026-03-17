const express = require('express')
const Router = express.Router()

const login = require('../controllers/auth/auth.controller')
const testAuth = require('../controllers/auth/testAuth.controller')
const verifyAdmin = require('../controllers/auth/verifyAdmin.controller')


// Private
Router.post('/admin',login)
Router.get('/test', testAuth)
Router.get('/verify', verifyAdmin)




module.exports = Router