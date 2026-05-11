const pool = require('../db/index');

const addNewSchool = async ({name, address, latitude, longitude}) => {
    const query = 'INSERT INTO schools (name, address, latitude, longitude) VALUES (?, ?, ?, ?)';
    const values = [name, address, latitude, longitude];
    try {
        const [result] = await pool.query(query, values);
        return result
    } catch (err) {
        console.error('Database Error: ', err)
        throw err;
    }
}

const getAllSchools = async () => {
    const query = 'SELECT * FROM schools';
    try {
        const [rows] = await pool.query(query);
        return rows;
    } catch (err) {
        console.error('Database Error: ', err);
        throw err;
    }
}

module.exports = { addNewSchool, getAllSchools }

