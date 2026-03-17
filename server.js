require('dotenv').config()
const logger = require('./src/config/logger')
const app = require('./src/app')
const connectDB = require('./src/config/db')

const startServer = async () =>{
    try {
        await connectDB()
        app.listen(process.env.PORT,()=>{
             logger.info(`Server started on port ${process.env.PORT}`);
        })
        
    } catch (error) {
        logger.error(`There has been one error${error.message}`)
        process.exit(1);
    }

}

startServer()
