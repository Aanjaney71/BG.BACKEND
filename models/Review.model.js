const mongoose = require('mongoose')

const ReviewSchema = new mongoose.Schema({
    clientName: { type: String, required: true },
    clientPhoto: String,
    projectType: String,
    rating: { type: Number, min: 1, max: 5, required: true },
    reviewText: { type: String, required: true },
    city: String,
    projectRef: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Project'
    },
    isApproved: { type: Boolean, default: false },
    isFeatured: { type: Boolean, default: false },
    createdAt: { type: Date, default: Date.now }
})

module.exports = mongoose.model('Review', ReviewSchema)
