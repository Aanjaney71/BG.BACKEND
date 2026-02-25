const mongoose = require('mongoose')
const slugify = require('slugify')

const ProjectSchema = new mongoose.Schema({
    title: { type: String, required: true, trim: true },
    slug: { type: String, unique: true },
    category: {
        type: String,
        enum: [
            'residential', 'commercial', 'interior',
            'renovation', 'urban_planning',
            'hospitality', 'landscape'
        ],
        required: true
    },
    location: { type: String, required: true },
    city: { type: String, required: true },
    year: { type: Number, required: true },
    area: String,
    clientType: String,
    description: { type: String, required: true },
    challenge: String,
    vision: String,
    solution: String,
    result: String,
    heroImage: { type: String, required: true },
    images: [String],
    floorPlans: [String],
    materials: [String],
    tags: [String],
    awards: [String],
    isFeatured: { type: Boolean, default: false },
    isPublished: { type: Boolean, default: false },
    sortOrder: { type: Number, default: 0 },
    viewCount: { type: Number, default: 0 },
    createdAt: { type: Date, default: Date.now },
    updatedAt: { type: Date, default: Date.now }
})

ProjectSchema.pre('save', function (next) {
    if (this.isNew || this.isModified('title')) {
        this.slug = slugify(this.title, { lower: true, strict: true })
    }
    this.updatedAt = Date.now()
    next()
})

module.exports = mongoose.model('Project', ProjectSchema)
