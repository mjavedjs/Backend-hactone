import mongoose from 'mongoose';

const fileSchema = new mongoose.Schema({
    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    filename: {
        type: String,
        required: true
    },
    originalName: {
        type: String,
        required: true
    },
    fileUrl: {
        type: String,
        required: true
    },
    public_id: {
        type: String,
        required: true
    },
    fileType: {
        type: String,
        required: true
    },
    reportDate: {
        type: Date,
        required: true
    },
    reportType: {
        type: String,
        required: true,
        enum: ['lab', 'imaging', 'pathology', 'prescription', 'other']
    },
    title: {
        type: String,
        required: true
    },
    description: {
        type: String
    },
    aiInsights: [{
        type: mongoose.Schema.Types.ObjectId,
        ref: 'AIInsight'
    }]
}, {
    timestamps: true
});

export const File = mongoose.model('File', fileSchema);