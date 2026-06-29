import jwt from "jsonwebtoken";
import { env } from "../config/env.js";
import { AuthenticationError } from "../errors/AuthenticationError.js";
export function authenticate(req, res, next) {
    try {

        console.log("Cookies:", req.cookies);

        const token = req.cookies?.token;

        console.log("Token:", token);

        if (!token) {
            throw new AuthenticationError("Authentication required.");
        }

        const decoded = jwt.verify(token, env.JWT_SECRET);

        req.user = decoded;

        next();

    } catch (error) {
        console.error(error);
        next(new AuthenticationError("Invalid or expired token"));
    }
}