const mongoose = require('mongoose')

const SiteSettingsSchema = new mongoose.Schema({
    studioName: String,
    tagline: String,
    phone: String,
    email: String,
    whatsapp: String,
    address: String,
    city: String,
    googleMapsUrl: String,
    instagramUrl: String,
    linkedinUrl: String,
    youtubeUrl: String,
    pinterestUrl: String,
    metaTitle: String,
    metaDescription: String,
    logoUrl: String,
    heroVideo: String,
    updatedAt: { type: Date, default: Date.now }
})

SiteSettingsSchema.pre('save', function (next) {
    this.updatedAt = Date.now()
    next()
})

module.exports = mongoose.model('SiteSettings', SiteSettingsSchema)
