const mongoose = require('mongoose');
const { type } = require('node:os');

const contactSchema = new mongoose.Schema({
    fullname:{
        type: String,
        required: true
    },
    phones: [String],
    socialmedia: {
        facebook: String,
        linkedin: String,
    }
},{timestamps: true})

const contact = mongoose.model("Contact",contactSchema);
module.exports = contact;