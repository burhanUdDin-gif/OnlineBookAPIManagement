

export const notFound = (req, res, next) => {
    res.status(404).json({
        error: "Not Found",
        message: `Route ${req.originalUrl} does not exist.`
    });
};

export const errorHandler = (err, req, res, next) => {
    console.error(err.stack);
    res.status(err.statusCode || 500).json({
        error: "Server Error",
        message: err.message || "Something went wrong."
    });
};