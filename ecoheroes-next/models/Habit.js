import mongoose from 'mongoose';

const HabitSchema = new mongoose.Schema(
    {
        userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
        date: { type: String, required: true },   // "YYYY-MM-DD"
        // Map of habitId → boolean, e.g. { reusable_box: true, no_straw: false }
        checked: { type: Map, of: Boolean, default: {} },
        claimed: { type: Boolean, default: false },  // whether points were already awarded
    },
    { timestamps: true }
);

// One record per user per day
HabitSchema.index({ userId: 1, date: 1 }, { unique: true });

export default mongoose.models.Habit ?? mongoose.model('Habit', HabitSchema);
