const Club = require('../../models/club.model')

const removeClub = async (req, res) =>{
    try {
        const {id} = req.params
        if (!id){
            return res.status(409).json({
                message: "Kindly Provide The Club"
            })
        }
        const club = await Club.findById(id)
        if(!club){
            return res.status(404).json({
                message: "This club does not exist"})
        }
        const deleteClub = await Club.findByIdAndDelete(id)
        return res.status(200).json({Message: "Club has been removed"})
        
    } catch (error) {
        res.status(500).json({ message: "Internal server error" })
        
    }
}

module.exports = removeClub