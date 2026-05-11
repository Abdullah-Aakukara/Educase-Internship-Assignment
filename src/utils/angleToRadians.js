// This util function converts angle values into radians, so that the values can be used by Math.sin/cos() functions.

const angleToRadians = value => {
    return value * Math.PI / 180
}

module.exports = angleToRadians;