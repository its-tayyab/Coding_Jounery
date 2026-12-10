const express = require('express');
const ejs = require('ejs')
const router = express.Router();



const MY_ROUTES = (req, res, next) => {
    console.log(`Request URL: ${req.originalUrl}`);
};
const words = 'tayab'

router.get('/', MY_ROUTES, (req, res) => {
    res.sendFile(__dirname + '/hello.html');
    res.json({ message: `Hello World` })
});

module.exports = router;
