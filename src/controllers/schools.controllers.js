const { addNewSchool, getAllSchools } = require('../services/schools.services.js') // import service functions
const calculateDistance = require('../utils/calculateDistance.js');

// for /POST-addSchool 
const addSchool = async (req, res) => {
    try {
        const result = await addNewSchool(req.body);
        res.status(200).json({
            message: "New School added successfully!"
        })
    } catch (err) {
        res.status(500).json({
            error : "Internal Server Error!"
        })
    }
}

// for /GET-listSchools
const getSchools = async (req, res) => {
    const {latitude, longitude} = req.query; 
    let distances = [];
    try {
        const schools = await getAllSchools();

        schools.forEach(school => { 
            school.distance = calculateDistance(latitude, longitude, school.latitude, school.longitude);
        });  
        
        const sortedSchools = schools.sort((a, b) => a.distance - b.distance);
        
        res.status(200).json({
            Schools: sortedSchools
        })
    } catch (err) {
        res.status(500).json({
            error: "Internal Server Error!"
        })
    }
}

module.exports = {addSchool, getSchools};