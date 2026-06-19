export const validateBook = (req, res, next) => {
    const { title, author, price } = req.body;

    if (!title || !author || price === undefined) {
        return res.status(400).json({
            error: "Bad Request",
            message: "title, author, and price are required fields."
        });
    }

    if (typeof price !== 'number') {
        return res.status(400).json({
            error: "Bad Request",
            message: "price must be a number."
        });
    }

    next();
};