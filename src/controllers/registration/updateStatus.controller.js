const { findByIdAndUpdate } = require("../../models/admin.model")

const updateStatus = async (req, res) => {
    try {
        const {id} = req.params
        const {status} = req.body
        if(!id){
            return res.status(409).json({message: "Kindly Provide the ID"})
        }
        if(!status){
            return res.status(409).json({message: "Kindly Provide the Status"})
        }
        const registration = await findByIdAndUpdate(id,{status}, {new: true})
        return res.status(200).json({message: "The Registration is updated"})
    } catch (error) {
        return res.status(500).json({message: "Internal server error"})
        
    }
}

module.exports = updateStatus;