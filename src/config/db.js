const mongoose = require('mongoose')
const logger = require('./logger')

const connectDB = async () =>{
    try {
        await mongoose.connect(process.env.MONGO_URI)
        logger.info("DB is connected")    
    } catch (error) {
        logger.error(`There Has Been Some Error In DB connection ${error.message}`)
        process.exit(1)
    }
    
}

module.exports = connectDB