const mongoose = require('mongoose');

const dataSchema = new mongoose.Schema({
    Name: {
        type: String,
        required: true
    },
    Salary: {
        type: Number, // String ki jagah Number use karein taake numerical values save ho sakein
        required: true
    },
    p_language: {
        type: String,
        default: 'JavaScript'
    },
    isManager: { // Spelling fix: 'isManegar' ko 'isManager' kar diya
        type: Boolean,
        default: false
    }
}, { timestamps: true }); // Timestamps add karne se createdAt aur updatedAt automatically save ho jayenge

const Data = mongoose.model('Data', dataSchema);
module.exports = Data;