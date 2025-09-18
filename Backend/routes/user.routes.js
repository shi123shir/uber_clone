const express = require('express')
const router = express.Router()
const {body} = require('express-validator')
const userControllers = require('../controllers/user.controllers')

router.post('/register',[
    body('email').isEmail().withMessage('Invalid Eamil'),
    body('fullname.firstname').isLength({min: 3}).withMessage('First name must be 3 char.'),
    body('password').isLength({min: 8}).withMessage('Password must be 8 chartar long')
], userControllers.registerUser)








module.exports = router