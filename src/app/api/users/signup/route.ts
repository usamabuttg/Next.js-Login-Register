import { connect } from "@/dbConfig/dbConfig";
import User from "@/models/userModel";
import { NextRequest, NextResponse } from "next/server";
import bcryptjs from "bcryptjs";

export async function POST(request: NextRequest) {
    try {
        await connect();

        const reqBody = await request.json();
        const username = typeof reqBody.username === "string" ? reqBody.username.trim() : "";
        const email = typeof reqBody.email === "string" ? reqBody.email.trim().toLowerCase() : "";
        const password = typeof reqBody.password === "string" ? reqBody.password : "";

        if (!username || !email || !password) {
            return NextResponse.json(
                { error: "Username, email and password are required" },
                { status: 400 }
            );
        }

        if (password.length < 6) {
            return NextResponse.json(
                { error: "Password must be at least 6 characters" },
                { status: 400 }
            );
        }

        const user = await User.findOne({
            $or: [{ email }, { username }],
        });

        if (user) {
            return NextResponse.json(
                { error: "A user with that username or email already exists" },
                { status: 400 }
            );
        }

        const salt = await bcryptjs.genSalt(10);
        const hashedPassword = await bcryptjs.hash(password, salt);

        const newUser = new User({
            username,
            email,
            password: hashedPassword
        });

        const savedUser = await newUser.save();
        
        return NextResponse.json({
            message: "User created successfully",
            success: true,
            user: {
                id: savedUser._id,
                username: savedUser.username,
                email: savedUser.email,
            }
        });

    } catch (error) {
        const message = error instanceof Error ? error.message : "Signup failed";
        return NextResponse.json(
            { error: message },
            { status: 500 }
        );
    }
}