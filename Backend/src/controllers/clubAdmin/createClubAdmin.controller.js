const Admin = require('../../models/admin.model')
const bcrypt = require('bcrypt')

const createAdmin = async (req, res) =>{
    try {
        const {email, password, role,  clubId} = req.body

        if (!email || !password ||!role){
            return res.status(401).json({
                message: "Kindly Provide All Credentials"
            })
        }
        const adminExist = await Admin.findOne({email})
        if(adminExist){
            return res.status(409).json({
                message: "User Already Exists"
            })
        }
        const saltRounds = 10
        hashPassword = await bcrypt.hash(password, saltRounds)
        const admin = await Admin.create({
            email,
            passwordHash: hashPassword,
            role,
            clubId
        })
        return res.status(201).json({
            message: "User Has Been Created"            
        })
        
    } catch (error) {
        res.status(500).json({
            message: "There has Been some Error"
        })
        
    }
}

module.exports = createAdmin