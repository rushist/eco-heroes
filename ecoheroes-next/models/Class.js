import mongoose from 'mongoose';

const ClassSchema = new mongoose.Schema(
    {
        name: { type: String, required: true, trim: true },
        // Short uppercase code teachers share with students (e.g. "ECO1A3")
        code: { type: String, required: true, unique: true, uppercase: true, trim: true },
        teacherId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    },
    { timestamps: true }
);

// Virtual: list of students in this class (resolved by querying User)
// Usage in API: const students = await User.find({ classId: cls._id })
ClassSchema.virtual('studentCount');

export default mongoose.models.Class ?? mongoose.model('Class', ClassSchema);
