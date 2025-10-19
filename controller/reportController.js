import { File } from '../model/File.js';
import { AIInsight } from '../model/AIInsight.js';
import { analyzeMedicalReport } from '../servies/geminiServies.js';

// Upload Medical Report
export const uploadReport = async (req, res, next) => {
    try {
        if (!req.files || !req.files.file) {
            return res.status(400).json({
                success: false,
                message: 'Please select a file to upload'
            });
        }

        const { title, description, reportType, date } = req.body;
        const file = req.files.file;

        // Store file info
        const medicalFile = await File.create({
            user: req.user._id,
            filename: file.name,
            originalName: file.name,
            fileUrl: `temp://${file.name}`, // Temporary URL
            public_id: `temp_${Date.now()}`,
            fileType: file.mimetype,
            reportDate: date || new Date(),
            reportType: reportType || 'other',
            title: title || file.name,
            description: description || ''
        });

        // Perform AI analysis
        let aiInsight = null;
        try {
            console.log('Starting AI analysis for file:', file.name);
            const analysis = await analyzeMedicalReport(file, file.name);
            
            // Save AI insights
            aiInsight = await AIInsight.create({
                file: medicalFile._id,
                user: req.user._id,
                englishSummary: analysis.englishSummary,
                urduSummary: analysis.urduSummary,
                abnormalValues: analysis.abnormalValues,
                doctorQuestions: analysis.doctorQuestions,
                foodSuggestions: analysis.foodSuggestions,
                homeRemedies: analysis.homeRemedies,
                friendlyNote: analysis.friendlyNote
            });
            
            console.log('AI analysis completed successfully');
        } catch (aiError) {
            console.error('AI analysis failed:', aiError);
            // Continue without AI analysis - don't fail the upload
        }

        res.status(201).json({
            success: true,
            message: aiInsight ? 'Report uploaded and analyzed successfully' : 'Report uploaded successfully (AI analysis pending)',
            file: medicalFile,
            aiInsight: aiInsight
        });

    } catch (error) {
        console.error('Upload report error:', error);
        next(error);
    }
};

// Get My Reports
export const getMyReports = async (req, res, next) => {
    try {
        const reports = await File.find({ user: req.user._id })
            .populate('aiInsights')
            .sort({ reportDate: -1 });

        res.status(200).json({
            success: true,
            reports
        });

    } catch (error) {
        console.error('Get reports error:', error);
        next(error);
    }
};

// Get Single Report
export const getReport = async (req, res, next) => {
    try {
        const report = await File.findOne({ 
            _id: req.params.id, 
            user: req.user._id 
        }).populate('aiInsights');

        if (!report) {
            return res.status(404).json({
                success: false,
                message: 'Report not found'
            });
        }

        res.status(200).json({
            success: true,
            report
        });

    } catch (error) {
        console.error('Get report error:', error);
        next(error);
    }
};

// Download Report
export const downloadReport = async (req, res, next) => {
    try {
        const report = await File.findOne({ 
            _id: req.params.id, 
            user: req.user._id 
        });

        if (!report) {
            return res.status(404).json({
                success: false,
                message: 'Report not found'
            });
        }

        // For now, return the file info and a download URL
        // In a real implementation, you would stream the actual file
        res.status(200).json({
            success: true,
            message: 'Download ready',
            file: {
                id: report._id,
                filename: report.originalName,
                fileType: report.fileType,
                downloadUrl: report.fileUrl,
                size: 'File size not available'
            }
        });

    } catch (error) {
        console.error('Download report error:', error);
        next(error);
    }
};

// Delete Report
export const deleteReport = async (req, res, next) => {
    try {
        const report = await File.findOne({ 
            _id: req.params.id, 
            user: req.user._id 
        });

        if (!report) {
            return res.status(404).json({
                success: false,
                message: 'Report not found'
            });
        }

        // Delete file record
        await File.findByIdAndDelete(req.params.id);

        res.status(200).json({
            success: true,
            message: 'Report deleted successfully'
        });

    } catch (error) {
        console.error('Delete report error:', error);
        next(error);
    }
};