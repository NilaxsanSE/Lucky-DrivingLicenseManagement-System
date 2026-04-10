import userModel from "../models/userModel.js";
import roleModel from "../models/roleModel.js";
import jwt from "jsonwebtoken";
import bcrypt from "bcrypt";
import validator from "validator";
import {ADMIN_ROLE, STUDENT_DRIVER_ROLE} from "../config/db.js";
import {sendGmail} from "../services/gmailService.js";


const createToken = (id) => {
    return jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: "7d" });
};

export const loginUser = async (req, res) => {
    const { email, password } = req.body;

    try {
        // Find user with role populated
        const user = await userModel.findOne({ email }).populate("role");

        if (!user) {
            return res.json({ success: false, message: "User does not exist" });
        }

        //for dev
        const salt=await bcrypt.genSalt(10)
        const hashedPassword= await bcrypt.hash(password,salt);
        console.log(password, hashedPassword);

        // Compare hashed password
        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) {
            return res.json({ success: false, message: "Invalid Password" });
        }

        const token = createToken(user._id);

        // Exclude password before sending back user
        const { password: userPassword, ...userWithoutPassword } = user.toObject();

        res.json({
            success: true,
            token,
            user: userWithoutPassword
        });

    } catch (error) {
        console.log(error);
        res.json({ success: false, message: "Error during login " + error.message || error });
    }
};


export const registerUser = async (req, res) => {
    const { firstName, lastName, email, password, mobile } = req.body;

    try {
        const exist = await userModel.findOne({ email });
        if (exist) {
            return res.json({ success: false, message: "User already exists" });
        }

        if (!validator.isEmail(email)) {
            return res.json({ success: false, message: "Enter a valid Email" });
        }

        if (password.length < 8) {
            return res.json({ success: false, message: "Password should be at least 8 characters long" });
        }

        if (!STUDENT_DRIVER_ROLE) {
            return res.json({ success: false, message: "StudentDriver role not initialized" });
        }

        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);

        const newUser = new userModel({
            firstName,
            lastName,
            email,
            password: hashedPassword,
            mobile,
            role: STUDENT_DRIVER_ROLE._id   // <—— hardcoded role here
        });

        const user = await newUser.save();
        console.log(user);
        const token = createToken(user._id);

        const emailId = email;
        const emailSubject = "Signup Successfully Completed!";
        const emailBody = `Congratulations!\nYou have successfully signed up to Lucky Learners \nwith\nUsername/Email - ${emailId}\nPassword : ${password}`;
        await sendGmail(emailId, emailSubject, emailBody);

        res.json({ success: true, token });

    } catch (error) {
        console.log(error);
        res.json({ success: false });
    }
};
