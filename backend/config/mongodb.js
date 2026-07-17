import mongoose from "mongoose";

const connectDB = async () => {

    mongoose.connection.on('connected', () => console.log("Database Connected"))
    const uri = process.env.MONGODB_URI;
    await mongoose.connect(uri.includes('PatientPlus') ? uri : `${uri}/PatientPlus`)

}

export default connectDB;