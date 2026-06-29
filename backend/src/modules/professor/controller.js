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


import { classes } from "./service.js";

export async function getClasses(req,res,next){

    try{

        const data=await classes(
            req.user.id,
            req.query.year
        );

        res.status(200).json({

            success:true,

            data

        });

    }
    catch(err){

        next(err);

    }

}


import { classDetails } from "./service.js";

export async function getClass(req,res,next){

    try{

        const data=await classDetails(
            req.params.id,
            req.user.id
        );

        res.status(200).json({

            success:true,

            data

        });

    }
    catch(err){

        next(err);

    }

}


import { sessions } from "./service.js";

export async function getSessions(req,res,next){

    try{

        const data=await sessions(
            req.params.id,
            req.user.id
        );

        res.status(200).json({

            success:true,

            data

        });

    }
    catch(err){

        next(err);

    }

}

import { attendance } from "./service.js";

export async function getAttendance(req,res,next){

    try{

        const data=await attendance(
            req.params.sessionId,
            req.user.id
        );

        res.status(200).json({

            success:true,

            data

        });

    }
    catch(err){

        next(err);

    }

}
