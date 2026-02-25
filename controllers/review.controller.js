const Review = require('../models/Review.model')
const User = require('../models/User.model')
const sendEmail = require('../utils/emailTemplates')

exports.getReviews = async (req, res, next) => {
    try {
        const limit = parseInt(req.query.limit) || 9
        const query = { isApproved: true }

        if (req.query.featured === 'true') {
            query.isFeatured = true
        }

        const reviews = await Review.find(query).sort({ createdAt: -1 }).limit(limit)
        res.status(200).json({ success: true, data: reviews })
    } catch (error) {
        next(error)
    }
}

exports.createReview = async (req, res, next) => {
    try {
        const review = await Review.create({ ...req.body, isApproved: false })

        // Send email to admin
        const adminHtml = `<h3>New Review Submitted</h3><p>By: ${review.clientName}</p><p>Rating: ${review.rating}</p><p>Review: ${review.reviewText}</p>`
        if (process.env.ADMIN_EMAIL) {
            await sendEmail({
                email: process.env.ADMIN_EMAIL,
                subject: `New Review for Approval - ${review.clientName}`,
                html: adminHtml
            })
        }

        res.status(201).json({ success: true, message: 'Review submitted for approval' })
    } catch (error) {
        next(error)
    }
}
