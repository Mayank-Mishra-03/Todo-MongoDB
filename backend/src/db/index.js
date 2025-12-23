import mongoose from "mongoose"

const connectToDB = async () => {
    try {
        const response = await mongoose.connect(`${process.env.MONGO_URI}/todo`)
        console.log("MongoDB connection successful: ", response.connection.host);
    } catch (error) {
        console.log("MongoDB connection failed: ", error);
        process.exit(1)
    }
}

export default connectToDB;