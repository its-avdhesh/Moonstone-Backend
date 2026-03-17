const mongoose = require('mongoose')
const sponsorSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
        minlength: 2,
        maxlength: 200,
        trim: true
    },
    url: {
        type: String,
        required: true,
        trim: true
    },
    logoPath: {
        type: String,
        required: true,
        trim: true
    },
    tier: {
        type: String,
        enum: ["title", "gold", "silver", "bronze"],
}
    
},{timestamps: true})


module.exports = mongoose.model("Sponsor", sponsorSchema)