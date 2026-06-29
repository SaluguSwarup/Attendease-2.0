import jwt from "jsonwebtoken";
import { env } from "../config/env.js";
import { prisma } from "../config/prisma.js";
import { AuthenticationError } from "../errors/AuthenticationError.js";

export async function authenticate(req, res, next) {

    try {

        const token = req.cookies?.token;

        if (!token) {
            throw new AuthenticationError("Authentication required.");
        }

        const payload = jwt.verify(token, env.JWT_SECRET);

        const professor = await prisma.professor.findUnique({

            where: {
                id: payload.id,
            },

            select: {
                id: true,
                name: true,
                email: true,
                department: true,
                createdAt: true,
                updatedAt: true,
            },

        });

        if (!professor) {
            throw new AuthenticationError("User not found.");
        }

        req.user = {
            ...professor,
            role: "PROFESSOR",
        };

        next();

    } catch (error) {

        next(new AuthenticationError("Invalid or expired token"));

    }

}