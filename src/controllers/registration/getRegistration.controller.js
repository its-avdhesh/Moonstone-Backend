const Registration = require('../../models/registration.model')

const getRegistration = async (req,res)=>{
    try {
        const {id} = req.params
        if (!id){
            return res.status(409).json({message: "Kindly Provide the ID"})
        }
        const registration = await Registration.findById(id).lean()
        if (!registration){
            return res.status(404).json({message: "Registration Does not Exist"})
        }
        return res.status(200).json({message: "Registration Found", registration})
        
        
        
    } catch (error) {
        return res.status(500).json({message: "Internal server error"})
        
    }

}

module.exports = getRegistration