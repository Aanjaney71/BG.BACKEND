const mongoose = require('mongoose')

const CareerListingSchema = new mongoose.Schema({
    position: { type: String, required: true },
    department: String,
    experience: String,
    location: String,
    jobType: {
        type: String,
        enum: ['full_time', 'part_time', 'freelance', 'internship']
    },
    description: String,
    requirements: [String],
    isActive: { type: Boolean, default: true },
    createdAt: { type: Date, default: Date.now }
})

module.exports = mongoose.model('CareerListing', CareerListingSchema)
