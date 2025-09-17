const mongoose = require('mongoose')
const bcrypt = require('bcrypt')
const jwt = require('jsonwebtoken')
const userSchema = new mongoose.Schema({
    fullname:{
           firstname : {
            type: String,
            required: true,
            minlength: [3, 'First name must be at least 3 characters']
           },
           lastname : {
              type: String,
              minlength :[3,'Last name must be at least 3 characters']
           }
    },
    email :{
        type : String,
        required: true,
        unique : true ,
        minlength : [5, 'Email must be  atlest 5 character long'],
    },
    password :{
         type : String, 
         required : true, 
         select:false
    }, 

    scoketId: {
        type : String,
    }
})

userSchema.methods.generateAuthToken = function (){
    const token = jwt.sign({_id : this._id},process.env.JWT_SECRET)
    return token;
}

userSchema.methods.comparePassword = async function (){
   return await bcrypt.compare(password,this.password)
}

userSchema.methods.hashPassword = async function (){
    return await bcrypt.hash(password,10)
}


const userModle = mongoose.model('user',userSchema)
module.exports = userModle;