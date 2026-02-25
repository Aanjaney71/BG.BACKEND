const SiteSettings = require('../models/SiteSettings.model')

exports.getSettings = async (req, res, next) => {
    try {
        const settings = await SiteSettings.findOne()
        res.status(200).json({ success: true, data: settings || {} })
    } catch (error) {
        next(error)
    }
}

exports.updateSettings = async (req, res, next) => {
    try {
        let settings = await SiteSettings.findOne()
        if (settings) {
            settings = await SiteSettings.findOneAndUpdate({}, req.body, { new: true, runValidators: true })
        } else {
            settings = await SiteSettings.create(req.body)
        }

        res.status(200).json({ success: true, data: settings })
    } catch (error) {
        next(error)
    }
}
