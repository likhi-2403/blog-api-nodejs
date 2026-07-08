const { body, validationResult } = require("express-validator");

// Validation rules for creating a post
const validatePost = [
    body("title")
        .notEmpty()
        .withMessage("Title is required"),

    body("content")
        .notEmpty()
        .withMessage("Content is required"),

    (req, res, next) => {
        const errors = validationResult(req);

        if (!errors.isEmpty()) {
            return res.status(400).json({
                success: false,
                errors: errors.array()
            });
        }

        next();
    }
];

module.exports = {
    validatePost
};