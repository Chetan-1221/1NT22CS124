const Url = require('../models/urlModel');
const { nanoid } = require('nanoid');
//Validate URL
function isValidUrl(url) {
    try {
        new URL(url);
        return true;
    } catch {
        return false;
    }
}

exports.createShortUrl = async (req, res, next) => {
    try {
        const { url, validity, shortcode } = req.body;
        if (!url || !isValidUrl(url)) {
            return res.status(400).json({ error: 'Invalid or missing URL.' });
        }
        let code = shortcode || nanoid(6);
        if (!/^[a-zA-Z0-9]{4,}$/.test(code)) {
            return res.status(400).json({ error: 'Shortcode must be alphanumeric and at least 4 chars.' });
        }
        let exists = await Url.findOne({ shortcode: code });
        if (exists) {
            if (shortcode) return res.status(409).json({ error: 'Shortcode already in use.' });
            code = nanoid(7);
        }
        const minutes = Number.isInteger(validity) ? validity : 30;
        const expiresAt = new Date(Date.now() + minutes * 60000);
        const newUrl = await Url.create({
            originalUrl: url,
            shortcode: code,
            expiresAt
        });
        return res.status(201).json({
            shortLink: `${req.protocol}://${req.get('host')}/${code}`,
            expiry: expiresAt.toISOString()
        });
    } catch (err) {
        next(err);
    }
};

exports.redirectShortUrl = async (req, res, next) => {
    try {
        const { shortcode } = req.params;
        const urlDoc = await Url.findOne({ shortcode });
        if (!urlDoc) return res.status(404).json({ error: 'Short URL not found.' });
        if (urlDoc.expiresAt < new Date()) return res.status(410).json({ error: 'Short URL expired.' });

        urlDoc.clicks += 1;
        urlDoc.clickDetails.push({
            referrer: req.get('referer') || '',
            geo: req.ip
        });
        await urlDoc.save();

        res.redirect(urlDoc.originalUrl);
    } catch (err) {
        next(err);
    }
};

exports.getShortUrlStats = async (req, res, next) => {
    try {
        const { shortcode } = req.params;
        const urlDoc = await Url.findOne({ shortcode });
        if (!urlDoc) return res.status(404).json({ error: 'Short URL not found.' });

        res.json({
            originalUrl: urlDoc.originalUrl,
            createdAt: urlDoc.createdAt,
            expiry: urlDoc.expiresAt,
            totalClicks: urlDoc.clicks,
            clickDetails: urlDoc.clickDetails
        });
    } catch (err) {
        next(err);
    }
};