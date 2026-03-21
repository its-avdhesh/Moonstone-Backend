const mongoose = require('mongoose')
const adminSchema = new mongoose.Schema({
    email:{
        type: String,
        required: true,
        unique: true,
        lowercase: true,

    },
    passwordHash:{
        type: String,
        required: true

    },
    role:{
        type: String,
        enum: ["master","club" ],
        required: true
    },
    clubId:{
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Club',
        required: function() {    
        return this.role === 'club'
  }
}

},{timestamps: true})

module.exports = mongoose.model("Admin", adminSchema)