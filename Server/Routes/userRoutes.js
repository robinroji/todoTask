const express = require('express')
const userModel = require('../Controller/userController')

const app = express.Router()

app.post('/register',userModel.Register)
app.post('/login',userModel.Login)

module.exports = app

