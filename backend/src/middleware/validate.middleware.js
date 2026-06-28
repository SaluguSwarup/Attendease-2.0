import { ValidationError } from "../errors/ValidationError.js";
export function validate(schema) {
    return (req, res, next) => {
        try {
            req.body = schema.parse(req.body);
            next();
        } catch (error) {
            next(
                new ValidationError(error.errors[0].message)
            );
        }
    };
}