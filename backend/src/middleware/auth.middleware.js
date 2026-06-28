import jwt from "jsonwebtoken";

import { env } from "../config/env.js";
import { AuthenticationError } from "../errors/AuthenticationError.js";
export function authenticate(req, res, next) {
    try {
        const authorization = req.headers.authorization;
        if (!authorization) {
            throw new AuthenticationError(
                "Authentication token missing"
            );
        }
        const token = authorization.replace("Bearer ", "");
        const decoded = jwt.verify(
            token,
            env.JWT_SECRET
        );
        req.user = decoded;
        next();
    } catch (error) {
        next(
            new AuthenticationError(
                "Invalid or expired token"
            )
        );
    }
}