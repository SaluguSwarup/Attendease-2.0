import { login } from "./service.js";
export async function loginController(req, res, next) {
    try {
        const { email, password } = req.body;
        const result = await login(email, password);
        res.status(200).json(result);
    } catch (error) {
        next(error);
    }
}
export function meController(req, res) {

    res.json({
        success: true,
        data: req.user,
    });

}