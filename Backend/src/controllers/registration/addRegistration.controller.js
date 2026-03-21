const Registration = require('../../models/registration.model')
const { v4: uuidv4 } = require('uuid')
const imagekit = require('../../services/storage.service')
const logger = require('../../config/logger')

const addRegistration = async (req,res)=>{
    try {
        if (!req.file) {
            return res.status(400).json({ message: "Please provide payment proof" });
          }
          
    const uploadResponse = await imagekit.upload({
        file: req.file.buffer,
        fileName: req.file.originalname,
        folder: '/payments'
    })
    const paymentProof = uploadResponse.url;

        const { studentName, studentEmail, eventId, mobileNumber, enrollmentNumber } = req.body

        if (!studentName || !studentEmail || !eventId || !mobileNumber || !enrollmentNumber) {
        return res.status(400).json({ message: "Please provide all required fields" })
} 
        const registrationId = uuidv4();
        const registration = await Registration.create({...req.body,registrationId, paymentProof })  
        
        logger.info(`Registration created: ${registrationId} for event ${eventId} by student ${studentEmail}`);
        return res.status(201).json({ message: "Regisratoin created", registration }) 
    } catch (error) {
          if (error.code === 11000) {
            return res.status(409).json({ message: "You have already registered for this event" })}

        logger.error("Registration creation error:", error);
        return res.status(500).json({ message: "Internal server error" });
        
    }

}

module.exports = addRegistration