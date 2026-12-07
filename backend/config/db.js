import mongoose from 'mongoose';

let connectionPromise = null;

export const connectDB = async () => {
    if (mongoose.connection.readyState === 1) {
        return mongoose.connection;
    }

    const uri = process.env.MONGO_URI;

    if (!uri) {
        throw new Error('MONGO_URI is not defined in environment variables');
    }

    // Avoid deprecation noise & make queries fail fast instead of buffering forever.
    mongoose.set('strictQuery', true);

    if (!connectionPromise) {
        connectionPromise = mongoose
            .connect(uri, {
                serverSelectionTimeoutMS: 10000,
            })
            .then((conn) => {
                console.log(
                    `✅ MongoDB connected: ${conn.connection.host}/${conn.connection.name}`,
                );
                return conn;
            })
            .catch((err) => {
                connectionPromise = null;
                throw err;
            });
    }

    return connectionPromise;
};