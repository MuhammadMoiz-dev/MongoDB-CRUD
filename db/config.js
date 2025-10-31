import mongoose from "mongoose";
import 'dotenv/config'

const url = process.env.MONGODB_URI

async function connectDB() {
    try {
        await mongoose.connect(url)
        console.log('database connected')
    }
    catch (err) {
        console.log(err)
    }
}

export default connectDB;