import mongoose from 'mongoose';

const UserSchema = new mongoose.Schema(
    {
        name: { type: String, required: true, trim: true },
        email: { type: String, required: true, unique: true, lowercase: true, trim: true },
        password: { type: String, required: true },          // bcrypt hash
        role: { type: String, enum: ['student', 'teacher'], default: 'student' },
        avatar: { type: String, default: 'astronaut' },
        classId: { type: mongoose.Schema.Types.ObjectId, ref: 'Class', default: null },
        score: { type: Number, default: 0, min: 0 },
    },
    { timestamps: true }
);

// Don't leak password hash in JSON responses
UserSchema.methods.toSafeObject = function () {
    const { password, __v, ...safe } = this.toObject();
    return safe;
};

export default mongoose.models.User ?? mongoose.model('User', UserSchema);
