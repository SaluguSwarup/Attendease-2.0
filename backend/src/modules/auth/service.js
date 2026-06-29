import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";

import { findUserByEmail } from "./repository.js";
import { env } from "../../config/env.js";

export async function login(email, password) {

    const user = await findUserByEmail(email);

    if (!user) {
        throw new Error("Invalid email or password");
    }

    const passwordMatches = await bcrypt.compare(
        password,
        user.passwordHash
    );

    if (!passwordMatches) {
        throw new Error("Invalid email or password");
    }

    const token = jwt.sign(
        {
            id: user.id,
            role: user.role,
            email: user.email,
        },
        env.JWT_SECRET,
        {
            expiresIn: "24h",
        }
    );

    return {
        token,
        user:{
            id:user.id,
            name:user.name,
            email:user.email,
            department:user.department,
            createdAt:user.createdAt,
            updatedAt:user.updatedAt,
            role:user.role
        }
    };
}