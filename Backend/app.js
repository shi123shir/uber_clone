const dotenv = require('dotenv')
dotenv.config()
const express = require('express');
const app = express()
const connectToDB = require('./db/db.js')

app.get('/',(req,res)=> {res.send({"result" : 200})})

connectToDB()

module.exports = app;
