const { Pool } = require("pg");

module.exports = new Pool({
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    database: process.env.DB_NAME,
    password: process.env.DB_PASSWORD,
    port: 5432 // the default PostgreSQL port, keep it seperate to the port express app.js listens on
});