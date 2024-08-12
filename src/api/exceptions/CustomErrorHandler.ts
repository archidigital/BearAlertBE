import { NextFunction, Request, Response } from "express";
import { BadRequestError, ExpressErrorMiddlewareInterface, HttpError, Middleware } from "routing-controllers";
import { Service } from "typedi";
import { RestResponseDto } from "../../business/DTO/rest-response.dto";


@Service()
@Middleware({ type: "after" })
export class CustomErrorHandler implements ExpressErrorMiddlewareInterface {
    public error(error: HttpError, request: Request, response: Response, next: NextFunction): void {
        if (response.headersSent) {
            return next(error);
        }

        const status = error.httpCode ?? 500;
        response.status(status).json({ success: false, message: error.name, errorList: [error.message] } as RestResponseDto);
    }
}
