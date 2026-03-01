import mongoose from 'mongoose';

const URI = process.env.MONGODB_URI;

if (!URI) {
    throw new Error('Please define MONGODB_URI in .env.local');
}

// Reuse connection across hot-reloads in dev
let cached = global._mongooseCache;
if (!cached) {
    cached = global._mongooseCache = { conn: null, promise: null };
}

export async function connectDB() {
    if (cached.conn) return cached.conn;

    if (!cached.promise) {
        cached.promise = mongoose.connect(URI, {
            bufferCommands: false,
        });
    }

    cached.conn = await cached.promise;
    return cached.conn;
}
