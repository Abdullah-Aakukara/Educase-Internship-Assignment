const degreeConverter = require('./angleToRadians'); // converts degrees into radians

const calculateDistance = (lat1, lon1, lat2, lon2) => {
    // Subtracting School's co-ordinates from Users'
    const subLatitude = lat2 - lat1
    const subLongitude = lon2 - lon1

    // Haversine formula for calculating distance in Km

    const R = 6371 // Earth's radius in kilometers

    const a = (Math.sin(degreeConverter(subLatitude)/2) * Math.sin(degreeConverter(subLatitude)/2)) 
              + Math.cos(degreeConverter(lat1)) * Math.cos(degreeConverter(lat2)) 
              * (Math.sin(degreeConverter(subLongitude)/2) * Math.sin(degreeConverter(subLongitude)/2))

    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a));
    

    const distance = R * c; // distance in km 

    return parseFloat(distance.toFixed(3));
}

module.exports = calculateDistance;