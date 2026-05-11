const express = require('express');
const {addSchool, getSchools} = require('../controllers/schools.controllers'); // Controller Function
const { requestValidate, validateMiddleware } = require('../middlewares/schools.validation'); // Validation Middleware

const router = express.Router();

router.post('/addSchool', requestValidate, addSchool);
router.get('/listSchools', validateMiddleware, getSchools);

module.exports = router