import userModel from "../models/userModel.js";
import roleModel from "../models/roleModel.js";
import validator from "validator";
import {STUDENT_DRIVER_ROLE} from "../config/db.js";
import bcrypt from "bcrypt";
import {sendGmail} from "../services/gmailService.js";


const createUser = async (firstName, lastName, email, password, mobile, roleId) => {

    if (password) {
        const saltRounds = 10;
        const hashedPassword = await bcrypt.hash(password, saltRounds);
        user.password = hashedPassword;
    }

    try {
        const exist = await userModel.findOne({ email });
        if (exist) {
            return { success: false, message: "User already exists" };
        }

        if (!validator.isEmail(email)) {
            return { success: false, message: "Enter a valid Email" };
        }

        if (password.length < 8) {
            return { success: false, message: "Password should be at least 8 characters long" };
        }



        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);

        const newUser = new userModel({
            firstName,
            lastName,
            email,
            password: hashedPassword,
            mobile,
            role: roleId
        });

        const user = await newUser.save();
        console.log(user);
        const token = createToken(user._id);

        const emailId = email;
        const emailSubject = "Signup Successfully Completed!";
        const emailBody = `Congratulations!\nYou have successfully signed up to Lucky Learners \nwith\nUsername/Email - ${emailId}\nPassword : ${password}`;
        await sendGmail(emailId, emailSubject, emailBody);

        res.json({ success: true, token, user });

    } catch (error) {
        console.log(error);
        res.json({ success: false });
    }

};


export const getAllUsers = async (req, res) => {
    try {
        const users = await userModel.find();

        // Check if there are any users in the database
        if (!users || users.length === 0) {
            return res.status(404).json({success: false, message: "No users found"});
        }
        res.json({success: true, users});

    } catch (error) {
        res.status(500).json({error: error.message});
    }
};

export const getAllUsersWithRoles = async (req, res) => {
    try {
        const users = await userModel.find().populate("role");

        if (!users || users.length === 0) {
            return res.status(404).json({success: false, message: "No users found"});
        }

        // Map and enhance each user object
        const sanitizedUsers = users.map(user => {
            const {password, role, ...userData} = user.toObject();
            return {
                ...userData,
                role, // include full role object
                roleName: role?.name || null, // add roleName for convenience
            };
        });

        res.json({success: true, users: sanitizedUsers});
    } catch (error) {
        res.status(500).json({error: error.message});
    }
};


export const getUserById = async (req, res) => {
    const {userId} = req.params;

    try {
        const user = await userModel.findById(userId).populate("role");

        if (!user) {
            return res.status(404).json({success: false, message: "User not found"});
        }

        const {password, ...userWithoutPassword} = user.toObject();
        res.json({success: true, user: userWithoutPassword});

    } catch (error) {
        res.status(500).json({error: error.message});
    }
};



export const updateUser = async (req, res) => {
    console.log(req.body);
    try {
        const { userId } = req.params;
        const { firstName, lastName, email, mobile, role, password } = req.body;

        const user = await userModel.findById(userId);
        if (!user) {
            return res.status(404).json({ success: false, message: "User not found" });
        }
        user.firstName = firstName;
        user.lastName = lastName;
        user.email = email;
        user.mobile = mobile;

        if (role) {
            const roleObj = await roleModel.findById(role._id);
            if (!roleObj) {
                return res.status(404).json({ success: false, message: "Role not found" });
            }
            user.role = roleObj._id;
        }

        // Update password if provided
        if (password) {
            const saltRounds = 10;
            const hashedPassword = await bcrypt.hash(password, saltRounds);
            user.password = hashedPassword;
        }

        await user.save();

        res.status(200).json({ success: true, message: "User updated successfully" });
    } catch (error) {
        console.error("Error updating user", error);
        res.status(500).json({ success: false, message: "Failed to update user", error: error.message });
    }
};

export const deleteUser = async (req, res) => {
    const {userId} = req.params;

    try {
        if (!userId) {
            return res.status(400).json({success: false, message: "User ID is required"});
        }

        const deletedUser = await userModel.findByIdAndDelete(userId);

        if (!deletedUser) {
            return res.status(404).json({success: false, message: "User not found"});
        }

        res.json({success: true, message: "User deleted successfully"});

    } catch (error) {
        res.status(500).json({error: error.message});
    }
};

