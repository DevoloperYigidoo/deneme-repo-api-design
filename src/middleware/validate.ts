import { ZodError, ZodType} from "zod"
import { Request,Response,NextFunction } from "express"
export const validateBody = (schema : ZodType) => {

    return (req:Request,res:Response,next:NextFunction) => {

        try {
            const validatedData = schema.parse(req.body);
            req.body = validatedData;
            next();
        } catch (error) {

            if(error instanceof ZodError) {

                return res.status(400).json({
                    errorMessage:"Invalid data",
                    details:error.issues.map(e => ({
                        field:e.path.join("."),
                        message:e.message,
                    }))
                })
            }

            next(error);
        }

    }
}

export const validateParams = (schema : ZodType) => {

    return (req:Request,res:Response,next:NextFunction) => {

        try {
            schema.parse(req.params);
            next();
        } catch (error) {

            if(error instanceof ZodError) {

                return res.status(400).json({
                    errorMessage:"Invalid data",
                    details:error.issues.map(e => ({
                        field:e.path.join("."),
                        message:e.message,
                    }))
                })
            }

            next(error);
        }

    }
}