import mongoose from "mongoose";
import roleModel from "../models/roleModel.js";
import fileTypeModel from "../models/fileTypeModel.js";
import vehicleTypeModel from "../models/vehicleTypeModel.js";

export const connectDB = async () => {
    await mongoose.connect(process.env.MONGODB_URI)
        .then(() => {
            console.log("DB Connected");
        })
        .catch((error) => {
            console.error("DB Connection Error:", error);
            process.exit(1); // Exit process if DB connection fails
        });

    await initDefaultTableData();
}

export var ADMIN_ROLE;
export var STUDENT_DRIVER_ROLE;


export const initDefaultTableData = async () =>{
    await initRoles();
    await initFileTypes();
    await initVehicleTypes();
}

const initRoles = async () => {

    [ADMIN_ROLE, STUDENT_DRIVER_ROLE] = await Promise.all([
        roleModel.findOne({ name: "Admin" }),
        roleModel.findOne({ name: "StudentDriver" })
    ]);

    if (!ADMIN_ROLE) {
        ADMIN_ROLE = await roleModel.create({ name: "Admin" });
        console.log("Created 'Admin' role.");
    }

    if (!STUDENT_DRIVER_ROLE) {
        STUDENT_DRIVER_ROLE = await roleModel.create({ name: "StudentDriver" });
        console.log("Created 'StudentDriver' role.");
    }

    console.log(`Roles Loaded ${ADMIN_ROLE.name}, ${STUDENT_DRIVER_ROLE.name}.`);
};



export var PAST_PAPER_FILE_TYPE;
export var LEARNING_MATERIAL_FILE_TYPE;
export var PHOTO_FILE_TYPE;
export var NIC_FRONT_FILE_TYPE;
export var NIC_BACK_FILE_TYPE;
export var PASSPORT_FRONT_FILE_TYPE;
export var PASSPORT_BACK_FILE_TYPE;
export var BIRTH_CERTIFICATE_FRONT_FILE_TYPE;
export var BIRTH_CERTIFICATE_BACK_FILE_TYPE;
export var DRIVING_LICENCE_FRONT_FILE_TYPE;
export var DRIVING_LICENCE_BACK_FILE_TYPE;

const initFileTypes = async () => {
    [
        PAST_PAPER_FILE_TYPE,
        LEARNING_MATERIAL_FILE_TYPE,
        PHOTO_FILE_TYPE,
        NIC_FRONT_FILE_TYPE,
        NIC_BACK_FILE_TYPE,
        PASSPORT_FRONT_FILE_TYPE,
        PASSPORT_BACK_FILE_TYPE,
        BIRTH_CERTIFICATE_FRONT_FILE_TYPE,
        BIRTH_CERTIFICATE_BACK_FILE_TYPE,
        DRIVING_LICENCE_FRONT_FILE_TYPE,
        DRIVING_LICENCE_BACK_FILE_TYPE
    ] = await Promise.all([
        fileTypeModel.findOne({ type: "PastPaper" }),
        fileTypeModel.findOne({ type: "LearningMaterial" }),
        fileTypeModel.findOne({ type: "Photo" }),
        fileTypeModel.findOne({ type: "NIC Front" }),
        fileTypeModel.findOne({ type: "NIC Back" }),
        fileTypeModel.findOne({ type: "Passport Front" }),
        fileTypeModel.findOne({ type: "Passport Back" }),
        fileTypeModel.findOne({ type: "Birth Certificate Front" }),
        fileTypeModel.findOne({ type: "Birth Certificate Back" }),
        fileTypeModel.findOne({ type: "Driving Licence Front" }),
        fileTypeModel.findOne({ type: "Driving Licence Back" })
    ]);

    if (!PAST_PAPER_FILE_TYPE) {
        PAST_PAPER_FILE_TYPE = await fileTypeModel.create({ type: "PastPaper" });
        console.log("Created 'PastPaper' file type.");
    }
    if (!LEARNING_MATERIAL_FILE_TYPE) {
        LEARNING_MATERIAL_FILE_TYPE = await fileTypeModel.create({ type: "LearningMaterial" });
        console.log("Created 'LearningMaterial' file type.");
    }
    if (!PHOTO_FILE_TYPE) {
        PHOTO_FILE_TYPE = await fileTypeModel.create({ type: "Photo" });
        console.log("Created 'Photo' file type.");
    }
    if (!NIC_FRONT_FILE_TYPE) {
        NIC_FRONT_FILE_TYPE = await fileTypeModel.create({ type: "NIC Front" });
        console.log("Created 'NIC Front' file type.");
    }
    if (!NIC_BACK_FILE_TYPE) {
        NIC_BACK_FILE_TYPE = await fileTypeModel.create({ type: "NIC Back" });
        console.log("Created 'NIC Back' file type.");
    }
    if (!PASSPORT_FRONT_FILE_TYPE) {
        PASSPORT_FRONT_FILE_TYPE = await fileTypeModel.create({ type: "Passport Front" });
        console.log("Created 'Passport Front' file type.");
    }
    if (!PASSPORT_BACK_FILE_TYPE) {
        PASSPORT_BACK_FILE_TYPE = await fileTypeModel.create({ type: "Passport Back" });
        console.log("Created 'Passport Back' file type.");
    }
    if (!BIRTH_CERTIFICATE_FRONT_FILE_TYPE) {
        BIRTH_CERTIFICATE_FRONT_FILE_TYPE = await fileTypeModel.create({ type: "Birth Certificate Front" });
        console.log("Created 'Birth Certificate Front' file type.");
    }
    if (!BIRTH_CERTIFICATE_BACK_FILE_TYPE) {
        BIRTH_CERTIFICATE_BACK_FILE_TYPE = await fileTypeModel.create({ type: "Birth Certificate Back" });
        console.log("Created 'Birth Certificate Back' file type.");
    }
    if (!DRIVING_LICENCE_FRONT_FILE_TYPE) {
        DRIVING_LICENCE_FRONT_FILE_TYPE = await fileTypeModel.create({ type: "Driving Licence Front" });
        console.log("Created 'Birth Certificate Front' file type.");
    }
    if (!DRIVING_LICENCE_BACK_FILE_TYPE) {
        DRIVING_LICENCE_BACK_FILE_TYPE = await fileTypeModel.create({ type: "Driving Licence Back" });
        console.log("Created 'Birth Certificate Back' file type.");
    }

    console.log("File types loaded successfully.");
};


export var VAN_VEHICLE_TYPE;
export var CAR_VEHICLE_TYPE;
export var MOTOR_BIKE_VEHICLE_TYPE;
export var THREE_WHEELER_VEHICLE_TYPE;

const initVehicleTypes = async () => {
    [VAN_VEHICLE_TYPE, CAR_VEHICLE_TYPE, MOTOR_BIKE_VEHICLE_TYPE, THREE_WHEELER_VEHICLE_TYPE] = await Promise.all([
        vehicleTypeModel.findOne({ type: "Van" }),
        vehicleTypeModel.findOne({ type: "Car" }),
        vehicleTypeModel.findOne({ type: "MotorBike" }),
        vehicleTypeModel.findOne({ type: "ThreeWheel" }),
    ]);

    if (!VAN_VEHICLE_TYPE) {
        VAN_VEHICLE_TYPE = await vehicleTypeModel.create({ type: "Van" });
        console.log("Created 'Van' vehicle type.");
    }
    if (!CAR_VEHICLE_TYPE) {
        CAR_VEHICLE_TYPE = await vehicleTypeModel.create({ type: "Car" });
        console.log("Created 'Car' vehicle type.");
    }
    if (!MOTOR_BIKE_VEHICLE_TYPE) {
        MOTOR_BIKE_VEHICLE_TYPE = await vehicleTypeModel.create({ type: "MotorBike" });
        console.log("Created 'MotorBike' vehicle type.");
    }
    if (!THREE_WHEELER_VEHICLE_TYPE) {
        THREE_WHEELER_VEHICLE_TYPE = await vehicleTypeModel.create({ type: "ThreeWheel" });
        console.log("Created 'ThreeWheel' vehicle type.");
    }

    console.log(`Vehicle types Loaded: ${VAN_VEHICLE_TYPE.type}, ${CAR_VEHICLE_TYPE.type}, ${MOTOR_BIKE_VEHICLE_TYPE.type}, ${THREE_WHEELER_VEHICLE_TYPE.type}.`);
};
