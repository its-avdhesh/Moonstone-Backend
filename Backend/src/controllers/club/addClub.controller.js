const Club = require('../../models/club.model')

const addClub = async (req, res) =>{
    try {
        const { name,description,type } = req.body
        if (!name || !description || !type){
            return res.status(400).json({
                message: "Kindly provide All fields"
            })
        }
        const club = await Club.create({
            name,
            description,
            type
        })
        
        return res.status(201).json({
            message: "Club created successfully",
            club
        })
        
    } catch (error) {
        return res.status(500).json({
            message: "Error creating club",
            error: error.message
        })
    }
}

module.exports = addClub
