const mongoose = require('mongoose')
function connectToDB() {
    mongoose.connect(process.env.DB_CON_URL).then(()=> console.log('Db is connected')).catch((err) => console.log(err.message))
}

module.exports = connectToDB;