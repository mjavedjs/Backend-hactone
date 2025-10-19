import mongoose from 'mongoose';

const vitalSchema = new mongoose.Schema({
    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    type: {
        type: String,
        required: true,
        enum: ['bp', 'sugar', 'weight', 'heart_rate', 'temperature', 'other']
    },
    value: {
        type: String,
        required: true
    },
    unit: {
        type: String,
        required: true
    },
    notes: {
        type: String
    },
    recordedAt: {
        type: Date,
        required: true
    }
}, {
    timestamps: true
});

export const Vital = mongoose.model('Vital', vitalSchema);