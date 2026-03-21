const compression = require('compression')
const express = require('express')
const cors = require('cors')
const helmet = require('helmet')
const cookieparser = require('cookie-parser')
const hpp = require('hpp')
const morgan = require('morgan')
const app = express()


const corsOptions = {
  origin: process.env.CLIENT_URL || 'http://localhost:5173',
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'DELETE'],
  allowedHeaders: ['Content-Type', 'Authorization']
}

app.use(compression())
app.use(helmet())
app.use(cors(corsOptions))
app.use(express.json())        
app.use(hpp())
app.use(cookieparser())
if (process.env.NODE_ENV !== 'production') {
  app.use(morgan('dev'))
}


const authRoutes = require('./routes/auth.routes')
const clubRoutes = require('./routes/club.routes')
const clubAdminRoutes = require('./routes/clubAdmin.routes')
const registrationRoutes = require('./routes/registration.routes')
const eventRoutes = require('./routes/events.routes')
const sponsorRoutes = require('./routes/sponsor.routes')
const dashboardRoutes = require('./routes/dashboard.routes')

app.get('/health',(req,res)=>{
    res.json({
        message: "Server is fine like an old wine"
    })

})
app.get('/home',(req,res)=>{
    res.json({
        message: "Server is Running"
    })

})

app.use("/api/v1/auth",authRoutes)
app.use("/api/v1/club",clubRoutes)
app.use("/api/v1/clubAdmin",clubAdminRoutes)
app.use("/api/v1/registration",registrationRoutes)
app.use("/api/v1/event",eventRoutes)
app.use("/api/v1/sponsor",sponsorRoutes)
app.use("/api/v1/dashboard",dashboardRoutes)





module.exports = app