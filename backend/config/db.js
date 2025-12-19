import mongoose from "mongoose"


const ConnectDB = async() => {
    try {
        mongoose.connection.on("connected", () => {
            return console.log("Databse is connected");

        })
        await mongoose.connect(`${process.env.MONGODB_URI}`)
    } catch (error) {
        console.error(error.message);
    }
}

export default ConnectDB;