import { login } from "./service.js";


export async function loginController(req, res, next) {
    try {
        const { email, password } = req.body;

        const { token, user } = await login(email, password);

        res.cookie("token", token, {
            httpOnly: true,
            secure: process.env.NODE_ENV === "production",
            sameSite: "lax",
            maxAge: 8 * 60 * 60 * 1000
        });

        res.status(200).json({
            success: true,
            data: user
        });

    } catch (err) {
        next(err);
    }
}

export function logoutController(req,res){

    res.clearCookie("token",{
        httpOnly:true,
        secure:process.env.NODE_ENV==="production",
        sameSite:"lax"
    });

    res.status(200).json({
        success:true,
        message:"Logged out successfully."
    });

}

export function meController(req, res) {

    
    res.json({
        success: true,
        data: req.user,
    });

}