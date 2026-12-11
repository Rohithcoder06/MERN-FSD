const mongoose = require ('mongoose')

const connectDB = async () => {
    try{
        const con = await mongoose.connect(process.env.MONGODB_URL)

        console.log('The MongoDB is connected successfully')

    }
    catch(error){

        console.log(' The MongoDB connection failed The server will not start')
        process.exit(1)
    }
};

module.exports = connectDB;