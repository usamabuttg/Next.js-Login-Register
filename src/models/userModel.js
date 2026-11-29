import mongoose from "mongoose";

const userSchema = new mongoose.Schema({ // <-- Capital 'S' in Schema
    username: {
         type: String,
         required: [true, "please provide a username"],
         unique: true
    },
    email: {
         type: String,
         required: [true, "please provide a email"],
         unique: true
    },
    password: {
        type: String,
        required: [true, "please provide a password"],
    },
    isVerified: {
        type: Boolean,
        default: false,
    },
    isAdmin: {
        type: Boolean,
        default: false,
    },
    forgotPasswordToken: String,
    forgotPasswordTokenExpiry: Date, 
    verifyToken: String,
    verifyTokenExpiry: Date,
});

// <-- 'models' plural mein hai aur end mein () laga hai
const User = mongoose.models.users || mongoose.model("users", userSchema);

export default User;