const dotenv = require('dotenv')
dotenv.config()
const express = require('express');
const app = express()

app.get('/',(req,res)=> {res.send({"result" : 200})})


// app.listen(3000,() => console.log('app is running'))



module.exports = app;
