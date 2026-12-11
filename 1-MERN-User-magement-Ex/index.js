const express = require('express')
const connectDB=require('./config/db');
const dotenv = require('dotenv')
const app = express()



const port = process.env.PORT || 3000;



dotenv.config();

app.get('/',(req,res) =>{
    res.send('Welcom to the server')
})

const Startserver = async () =>{
    
    await connectDB()

    app.listen(port,() =>{
    console.log(`The server is Running in port ${port}`)
})
}

Startserver();
