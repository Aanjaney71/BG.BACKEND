const mongoose = require('mongoose')

const JobApplicationSchema = new mongoose.Schema({
    name: { type: String, required: true },
    email: { type: String, required: true },
    phone: String,
    position: { type: String, required: true },
    experience: String,
    portfolioLink: String,
    resumeUrl: { type: String, required: true },
    coverLetter: String,
    referralSource: String,
    status: {
        type: String,
        enum: [
            'pending', 'reviewed', 'shortlisted',
            'interviewed', 'selected', 'rejected'
        ],
        default: 'pending'
    },
    adminNotes: String,
    createdAt: { type: Date, default: Date.now }
})

module.exports = mongoose.model('JobApplication', JobApplicationSchema)
