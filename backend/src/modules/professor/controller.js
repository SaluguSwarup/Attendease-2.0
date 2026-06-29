import { getProfessorDashboardService } from "./service.js"
export async function getProfessorDashboardController(req,res,next){
    try{
        const professor=await getProfessorDashboardService(req.user.id);
        res.status(200).json({
            success:true,
            data:professor
        });
    }
    catch(err){
        next(err);
    }
}