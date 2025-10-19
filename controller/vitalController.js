import { Vital } from '../model/Vital.js';

// Add Vital
export const addVital = async (req, res, next) => {
    try {
        const { 
            bloodPressure, 
            heartRate, 
            temperature, 
            weight, 
            height, 
            bloodSugar, 
            oxygenSaturation, 
            notes, 
            date, 
            time 
        } = req.body;

        // Create individual vital records for each measurement
        const vitals = [];

        // Blood Pressure
        if (bloodPressure && bloodPressure.systolic && bloodPressure.diastolic) {
            vitals.push({
                user: req.user._id,
                type: 'bp',
                value: `${bloodPressure.systolic}/${bloodPressure.diastolic}`,
                unit: 'mmHg',
                notes: notes,
                recordedAt: new Date(`${date}T${time}`)
            });
        }

        // Heart Rate
        if (heartRate) {
            vitals.push({
                user: req.user._id,
                type: 'heart_rate',
                value: heartRate.toString(),
                unit: 'BPM',
                notes: notes,
                recordedAt: new Date(`${date}T${time}`)
            });
        }

        // Temperature
        if (temperature) {
            vitals.push({
                user: req.user._id,
                type: 'temperature',
                value: temperature.toString(),
                unit: '°F',
                notes: notes,
                recordedAt: new Date(`${date}T${time}`)
            });
        }

        // Weight
        if (weight) {
            vitals.push({
                user: req.user._id,
                type: 'weight',
                value: weight.toString(),
                unit: 'lbs',
                notes: notes,
                recordedAt: new Date(`${date}T${time}`)
            });
        }

        // Blood Sugar
        if (bloodSugar) {
            vitals.push({
                user: req.user._id,
                type: 'sugar',
                value: bloodSugar.toString(),
                unit: 'mg/dL',
                notes: notes,
                recordedAt: new Date(`${date}T${time}`)
            });
        }

        // Oxygen Saturation
        if (oxygenSaturation) {
            vitals.push({
                user: req.user._id,
                type: 'other',
                value: oxygenSaturation.toString(),
                unit: '%',
                notes: `Oxygen Saturation - ${notes || ''}`,
                recordedAt: new Date(`${date}T${time}`)
            });
        }

        if (vitals.length === 0) {
            return res.status(400).json({
                success: false,
                message: 'Please provide at least one vital sign measurement'
            });
        }

        const createdVitals = await Vital.insertMany(vitals);

        res.status(201).json({
            success: true,
            message: 'Vital signs recorded successfully',
            vitals: createdVitals
        });

    } catch (error) {
        console.error('Add vital error:', error);
        next(error);
    }
};

// Get My Vitals
export const getMyVitals = async (req, res, next) => {
    try {
        const { type, startDate, endDate } = req.query;
        
        let query = { user: req.user._id };
        
        if (type) query.type = type;
        if (startDate && endDate) {
            query.recordedAt = {
                $gte: new Date(startDate),
                $lte: new Date(endDate)
            };
        }

        const vitals = await Vital.find(query).sort({ recordedAt: -1 });

        res.status(200).json({
            success: true,
            vitals
        });

    } catch (error) {
        console.error('Get vitals error:', error);
        next(error);
    }
};

// Get Single Vital
export const getVital = async (req, res, next) => {
    try {
        const vital = await Vital.findOne({ 
            _id: req.params.id, 
            user: req.user._id 
        });

        if (!vital) {
            return res.status(404).json({
                success: false,
                message: 'Vital not found'
            });
        }

        res.status(200).json({
            success: true,
            vital
        });

    } catch (error) {
        next(error);
    }
};

// Update Vital
export const updateVital = async (req, res, next) => {
    try {
        const vital = await Vital.findOne({ 
            _id: req.params.id, 
            user: req.user._id 
        });

        if (!vital) {
            return res.status(404).json({
                success: false,
                message: 'Vital not found'
            });
        }

        const updatedVital = await Vital.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true, runValidators: true }
        );

        res.status(200).json({
            success: true,
            message: 'Vital updated successfully',
            vital: updatedVital
        });

    } catch (error) {
        next(error);
    }
};

// Delete Vital
export const deleteVital = async (req, res, next) => {
    try {
        const vital = await Vital.findOne({ 
            _id: req.params.id, 
            user: req.user._id 
        });

        if (!vital) {
            return res.status(404).json({
                success: false,
                message: 'Vital not found'
            });
        }

        await Vital.findByIdAndDelete(req.params.id);

        res.status(200).json({
            success: true,
            message: 'Vital deleted successfully'
        });

    } catch (error) {
        next(error);
    }
};

// Get Timeline (Reports + Vitals)
export const getTimeline = async (req, res, next) => {
    try {
        const { File } = await import('../model/File.js');
        
        const vitals = await Vital.find({ user: req.user._id })
            .sort({ recordedAt: -1 })
            .limit(50);

        const reports = await File.find({ user: req.user._id })
            .sort({ reportDate: -1 })
            .limit(50);

        const timeline = [
            ...vitals.map(v => ({ ...v.toObject(), itemType: 'vital' })),
            ...reports.map(r => ({ ...r.toObject(), itemType: 'report' }))
        ].sort((a, b) => new Date(b.recordedAt || b.reportDate) - new Date(a.recordedAt || a.reportDate));

        res.status(200).json({
            success: true,
            timeline
        });

    } catch (error) {
        console.error('Timeline error:', error);
        next(error);
    }
};