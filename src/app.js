const express = require('express')
const schoolsRouter = require('./routes/schools.routes')
const app = express();

app.use(express.json());

app.use('/schools', schoolsRouter)

module.exports = app