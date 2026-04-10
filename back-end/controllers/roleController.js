import roleModel from "../models/roleModel.js";

// Create a new role
export const createRole = async (req, res) => {
    try {
        const { name } = req.body;
        if (!name) {
            return res.status(400).json({ success: false, message: "Role name is required" });
        }

        const role = await roleModel.create({ name });
        res.status(201).json({ success: true, role });
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
};

// Get all roles
export const getAllRoles = async (req, res) => {
    try {
        const roles = await roleModel.find();
        res.json({ success: true, roles });
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
};

// Get role by ID
export const getRoleById = async (req, res) => {
    try {
        const { roleId } = req.params;
        const role = await roleModel.findById(roleId);

        if (!role) {
            return res.status(404).json({ success: false, message: "Role not found" });
        }

        res.json({ success: true, role });
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
};

// Update a role
export const updateRole = async (req, res) => {
    try {
        const { roleId } = req.params;
        const { name } = req.body;

        const updatedRole = await roleModel.findByIdAndUpdate(
            roleId,
            { name },
            { new: true, runValidators: true }
        );

        if (!updatedRole) {
            return res.status(404).json({ success: false, message: "Role not found" });
        }

        res.json({ success: true, role: updatedRole });
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
};

// Delete a role
export const deleteRole = async (req, res) => {
    try {
        const { roleId } = req.params;
        const deletedRole = await roleModel.findByIdAndDelete(roleId);

        if (!deletedRole) {
            return res.status(404).json({ success: false, message: "Role not found" });
        }

        res.json({ success: true, message: "Role deleted successfully" });
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
};
