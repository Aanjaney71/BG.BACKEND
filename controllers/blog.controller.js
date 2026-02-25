const BlogPost = require('../models/BlogPost.model')

exports.getPosts = async (req, res, next) => {
    try {
        const { category, tag, page = 1, limit = 9 } = req.query
        const query = { isPublished: true }

        if (category) query.category = category
        if (tag) query.tags = tag

        const posts = await BlogPost.find(query)
            .sort({ publishedAt: -1, createdAt: -1 })
            .skip((page - 1) * limit)
            .limit(parseInt(limit))

        const totalCount = await BlogPost.countDocuments(query)

        res.status(200).json({
            success: true,
            data: posts,
            totalCount,
            page: parseInt(page),
            pages: Math.ceil(totalCount / limit)
        })
    } catch (error) {
        next(error)
    }
}

exports.getPostBySlug = async (req, res, next) => {
    try {
        const post = await BlogPost.findOne({ slug: req.params.slug, isPublished: true })
        if (!post) {
            return res.status(404).json({ success: false, message: 'Post not found' })
        }

        post.viewCount += 1
        await post.save()

        const related = await BlogPost.find({
            category: post.category,
            _id: { $ne: post._id },
            isPublished: true
        }).limit(3)

        res.status(200).json({
            success: true,
            data: post,
            related
        })
    } catch (error) {
        next(error)
    }
}
