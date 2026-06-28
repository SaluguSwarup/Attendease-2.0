import { AppError } from "./AppError.js";
export class AuthenticationError extends AppError {
    constructor(message = "Authentication Failed") {
    super(message, 401);
    }
}