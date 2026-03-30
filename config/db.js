const mongoose = require('mongoose');
const config = require('config'); //to bring config file here
const db = config.get('mongoURI'); //get any values from that json file

    //to connect to mongoDB, it gives us back a promise
const connectDB = async() =>  {
    try{
       await mongoose.connect(db); //waits for connection
        console.log('Mongodb connected...');
    }catch(err){
        console.error(err.message);
        //exit process with failure
        process.exit(1);
    }
}

module.exports = connectDB;
