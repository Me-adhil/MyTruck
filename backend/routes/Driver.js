const express = require('express');
const Driverrouter = express.Router();
Driverrouter.route('/').get((req, res) => {
    res.json({
        message: "driver"
    })
})

module.exports = Driverrouter;