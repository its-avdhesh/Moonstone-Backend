const Admin = require('../../models/admin.model')

const removeAdmin = async (req,res) => {
    try {
        const {id} = req.params
        if (!id){
            return res.status(400).json({
                message: "Kindly Provide all the details"
            })
        }
        const admin = await Admin.findById(id)
        if (!admin){
            return res.status(404).json({
                message: "Admin Does not exist"
            })
        }
        const deleteAdmin = await Admin.findByIdAndDelete(id)
        res.status(200).json({
            message: `Admin Has been Removed ${admin.email}`

        })
        
    } catch (error) {
        res.status(500).json({ message: "Internal server error" })
}
        
    }

module.exports = removeAdmin