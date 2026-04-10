import vehicleTypeModel from '../models/vehicleTypeModel.js';

// CREATE
export const createVehicleType = async (req, res) => {
    try {
        const { type } = req.body;
        const newVehicleType = new vehicleTypeModel({ type });
        await newVehicleType.save();
        res.status(201).json(newVehicleType);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

// READ ALL
export const getAllVehicleTypes = async (req, res) => {
    try {
        const vehicleTypes = await vehicleTypeModel.find();
        res.status(200).json(vehicleTypes);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// READ SINGLE
export const getVehicleTypeById = async (req, res) => {
    try {
        const vehicleType = await vehicleTypeModel.findById(req.params.id);
        if (!vehicleType) return res.status(404).json({ message: 'Vehicle type not found' });
        res.status(200).json(vehicleType);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// UPDATE
export const updateVehicleType = async (req, res) => {
    try {
        const { type } = req.body;
        const updatedVehicleType = await vehicleTypeModel.findByIdAndUpdate(
            req.params.id,
            { type },
            { new: true }
        );
        if (!updatedVehicleType) return res.status(404).json({ message: 'Vehicle type not found' });
        res.status(200).json(updatedVehicleType);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

// DELETE
export const deleteVehicleType = async (req, res) => {
    try {
        const deletedVehicleType = await vehicleTypeModel.findByIdAndDelete(req.params.id);
        if (!deletedVehicleType) return res.status(404).json({ message: 'Vehicle type not found' });
        res.status(200).json({ message: 'Vehicle type deleted' });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};