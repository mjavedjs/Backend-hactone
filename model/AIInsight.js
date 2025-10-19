import mongoose from 'mongoose';

const aiInsightSchema = new mongoose.Schema({
    file: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'File',
        required: true
    },
    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    englishSummary: {
        type: String,
        required: true
    },
    urduSummary: {
        type: String,
        required: true
    },
    abnormalValues: [{
        parameter: String,
        value: String,
        normalRange: String,
        significance: String
    }],
    doctorQuestions: [String],
    foodSuggestions: {
        toEat: [String],
        toAvoid: [String]
    },
    homeRemedies: [String],
    friendlyNote: {
        type: String,
        default: 'Always consult your doctor before making any decision.'
    }
}, {
    timestamps: true
});

export const AIInsight = mongoose.model('AIInsight', aiInsightSchema);