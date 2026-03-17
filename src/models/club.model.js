const mongoose = require('mongoose')

const clubSchema = new mongoose.Schema({
    name:{
        type: String,
        required: true,
        minlength: 3,
        maxlength: 15,

    },
    description:{
        type: String,
        required: true,
        minlength: 10,
        maxlength: 5000
    },
    type:{
        type:String,
        required: true,
        enum: ["Techno", "Sports", "Cultural"]
    },

},{timestamps: true})


module.exports = mongoose.model("Club", clubSchema)

