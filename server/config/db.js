const { default: mongoose } = require("mongoose");


const connectDB = async (req,res) =>{
    try {
        const res = await mongoose.connect(process.env.MONGO_URI);
        if(res){
            console.log('Successfully Connected to DATABASE');
        }
    } catch (error) {
        console.log('error while connecting to the DATABASE');
    }
}

module.exports = connectDB