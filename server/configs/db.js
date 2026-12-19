import mongoose  from "mongoose";
import dns from "dns";

dns.setServers(["8.8.8.8", "8.8.4.4"]);

const connectDB = async () => {
    try {
        mongoose.connection.on('connected', () => {
            console.log("MongoDB connected successfully");
            })

            let MONGODB_URI = process.env.MONGODB_URI;
            const projectName = "Resume_Builder";

            if (!MONGODB_URI) {
                throw new Error("MONGODB_URI is not defined in environment variables");
            }

            if (MONGODB_URI.endsWith("/")) {
                MONGODB_URI = MONGODB_URI.slice(0, -1);
            }

            await mongoose.connect(`${MONGODB_URI}/${projectName}`);
        
    } catch (error) {
        console.error("MongoDB connection failed:", error);
    }
}

export default connectDB;