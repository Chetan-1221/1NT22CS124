module.exports = (req, res, next) => {
    // Example: log method and URL
    // Replace with your custom logger as required
    // console.log(`[${new Date().toISOString()}] ${req.method} ${req.originalUrl}`);
    next();
};