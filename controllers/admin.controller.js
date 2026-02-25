const Project = require('../models/Project.model')
const Review = require('../models/Review.model')
const ContactLead = require('../models/ContactLead.model')
const JobApplication = require('../models/JobApplication.model')
const CareerListing = require('../models/CareerListing.model')
const BlogPost = require('../models/BlogPost.model')

exports.getStats = async (req, res, next) => {
    try {
        const totalProjects = await Project.countDocuments()
        const publishedProjects = await Project.countDocuments({ isPublished: true })
        const totalLeads = await ContactLead.countDocuments()

        const sevenDaysAgo = new Date()
        sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7)
        const newLeads = await ContactLead.countDocuments({ createdAt: { $gte: sevenDaysAgo } })

        const convertedLeads = await ContactLead.countDocuments({ status: 'converted' })
        const pendingReviews = await Review.countDocuments({ isApproved: false })
        const totalReviews = await Review.countDocuments()
        const newApplications = await JobApplication.countDocuments({ status: 'pending' })
        const totalBlogPosts = await BlogPost.countDocuments()
        const activeListings = await CareerListing.countDocuments({ isActive: true })

        const firstDayOfMonth = new Date()
        firstDayOfMonth.setDate(1)
        const leadsThisMonth = await ContactLead.countDocuments({ createdAt: { $gte: firstDayOfMonth } })

        const topProjects = await Project.find({ isPublished: true }).sort({ viewCount: -1 }).limit(5).select('title slug viewCount category')

        res.status(200).json({
            success: true,
            data: {
                totalProjects,
                publishedProjects,
                totalLeads,
                newLeads,
                convertedLeads,
                pendingReviews,
                totalReviews,
                newApplications,
                totalBlogPosts,
                activeListings,
                leadsThisMonth,
                topProjects
            }
        })
    } catch (error) {
        next(error)
    }
}
// For simplicity, other admin CRUD actions would be similar to regular CRUD but without restrictions plus toggle flags
