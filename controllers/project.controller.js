const Project = require('../models/Project.model')

exports.getProjects = async (req, res, next) => {
    try {
        const { category, city, featured, page = 1, limit = 12 } = req.query
        const query = { isPublished: true }

        if (category) query.category = category
        if (city) query.city = city
        if (featured) query.isFeatured = featured === 'true'

        const projects = await Project.find(query)
            .sort({ sortOrder: 1, createdAt: -1 })
            .skip((page - 1) * limit)
            .limit(parseInt(limit))

        const totalCount = await Project.countDocuments(query)

        res.status(200).json({
            success: true,
            data: projects,
            totalCount,
            page: parseInt(page),
            pages: Math.ceil(totalCount / limit)
        })
    } catch (error) {
        next(error)
    }
}

exports.getProjectBySlug = async (req, res, next) => {
    try {
        const project = await Project.findOne({ slug: req.params.slug, isPublished: true })
        if (!project) {
            return res.status(404).json({ success: false, message: 'Project not found' })
        }

        project.viewCount += 1
        await project.save()

        // Find prev and next slugs
        const prev = await Project.findOne({ sortOrder: { $lt: project.sortOrder }, isPublished: true }).sort({ sortOrder: -1 })
        const nextProject = await Project.findOne({ sortOrder: { $gt: project.sortOrder }, isPublished: true }).sort({ sortOrder: 1 })

        res.status(200).json({
            success: true,
            data: project,
            prevSlug: prev ? prev.slug : null,
            nextSlug: nextProject ? nextProject.slug : null
        })
    } catch (error) {
        next(error)
    }
}

exports.getFeaturedProjects = async (req, res, next) => {
    try {
        const limit = parseInt(req.query.limit) || 6
        const projects = await Project.find({ isFeatured: true, isPublished: true })
            .sort({ sortOrder: 1 })
            .limit(limit)

        res.status(200).json({
            success: true,
            data: projects
        })
    } catch (error) {
        next(error)
    }
}
