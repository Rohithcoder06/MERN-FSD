const mongoose = require ('mongoose')

const Userschema = new mongoose.Schema({
    namme :{
        type:String,
        require:true,
        trim:true
    },
    email :{
        type:String,
        require:true,
        trim:true
    },
    password :{
        type:String,
        require:true,
    },
    age:{
        type:Number,
        require:true,
        trim:true
    },
    role:{
        type:String,
        enum:['USER','ADMIN'],
        default: 'USER'
    }
})

const USER = mongoose.model('USER',Userschema)

module.exports = USER;