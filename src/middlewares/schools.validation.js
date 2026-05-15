const {body, validationResult, query} = require('express-validator');

const requestValidate = [
    body('name').trim().notEmpty().isString().withMessage('Name of the School is required'),
    body('address').trim().notEmpty().isString().withMessage('Address of the School is required'),
    body('latitude').notEmpty().isFloat({min: -90, max: 90}).withMessage('Latitude must be between -90 and 90 degrees'),
    body('longitude').notEmpty().isFloat({min: -180, max: 180}).withMessage('Longitude must be between -180 and 180 degrees'),
    (req, res, next) => {
        const result = validationResult(req);
        if (!result.isEmpty()) {
            return res.status(400).json({
                errors : result.array()
            })
        }
        next(); // call next() to move on to controller
    }
]

const validateMiddleware = [
    query('latitude').notEmpty().isFloat({min: -90, max: 90}).withMessage('Latitude must be between -90 and 90 degrees'),
    query('longitude').notEmpty().isFloat({min: -180, max: 180}).withMessage('Longitude must be between -180 and 180 degrees'),
    (req, res, next) => {
        const result = validationResult(req);
        if (!result.isEmpty()) {
            return res.status(400).json({
                errors : result.array()
            })
        }
        next(); // call next() to move on to controller
    }
]

module.exports = {requestValidate, validateMiddleware};

