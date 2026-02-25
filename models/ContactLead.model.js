const mongoose = require('mongoose')

const ContactLeadSchema = new mongoose.Schema({
    name: { type: String, required: true },
    email: { type: String, required: true },
    phone: { type: String, required: true },
    projectType: String,
    location: String,
    budget: String,
    timeline: String,
    description: String,
    referralSource: String,
    attachments: [String],
    status: {
        type: String,
        enum: [
            'new', 'contacted', 'meeting_scheduled',
            'proposal_sent', 'converted', 'lost'
        ],
        default: 'new'
    },
    adminNotes: String,
    createdAt: { type: Date, default: Date.now },
    updatedAt: { type: Date, default: Date.now }
})

ContactLeadSchema.pre('save', function (next) {
    this.updatedAt = Date.now()
    next()
})

module.exports = mongoose.model('ContactLead', ContactLeadSchema)
