const mongoose = require('mongoose')
const slugify = require('slugify')

const BlogPostSchema = new mongoose.Schema({
    title: { type: String, required: true },
    slug: { type: String, unique: true },
    content: { type: String, required: true },
    excerpt: String,
    heroImage: String,
    category: String,
    tags: [String],
    author: { type: String, default: 'Studio Team' },
    readTime: Number,
    isPublished: { type: Boolean, default: false },
    publishedAt: Date,
    viewCount: { type: Number, default: 0 },
    createdAt: { type: Date, default: Date.now },
    updatedAt: { type: Date, default: Date.now }
})

BlogPostSchema.pre('save', function (next) {
    if (this.isNew || this.isModified('title')) {
        this.slug = slugify(this.title, { lower: true, strict: true })
    }
    this.updatedAt = Date.now()
    next()
})

module.exports = mongoose.model('BlogPost', BlogPostSchema)
