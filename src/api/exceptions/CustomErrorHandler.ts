import { NextFunction, Request, Response } from "express";
import { BadRequestError, ExpressErrorMiddlewareInterface, HttpError, Middleware } from "routing-controllers";
import { Service } from "typedi";
import { RestResponseDto } from "../../business/DTO/rest-response.dto";
import { ValidationError } from "class-validator";
import { ListHelper } from "../../application/helpers/list.helper";

class BadRequestWithValidationErrors extends BadRequestError {
    private errors: ValidationError[];

    constructor(errorList: ValidationError[]) {
        super("Bad request");
        this.errors = errorList;
    }

    private static recursivelyGetErrors(errors: ValidationError[]): string[] {
        const errorList: string[] = [];
        for (const error of errors) {
            if (!error.children?.length) {
                if (error.constraints) {
                    const values = Object.values(error.constraints);
                    errorList.push(...values);
                }
            } else {
                if (error.children) {
                    errorList.push(...this.recursivelyGetErrors(error.children));
                }
            }
        }
        return ListHelper.removeDuplicates(errorList);
    }

    public static listErrors(error: BadRequestWithValidationErrors): string[] {
        const errorList: string[] = this.recursivelyGetErrors(error.errors);
        return errorList;
    }
}

@Service()
@Middleware({ type: "after" })
export class CustomErrorHandler implements ExpressErrorMiddlewareInterface {
    public error(error: HttpError, request: Request, response: Response, next: NextFunction): void {
        if (response.headersSent) {
            return next(error);
        }

        if (error instanceof BadRequestError) {
            if (Object.keys(error).includes("errors")) {
                const errorList = BadRequestWithValidationErrors.listErrors(error as BadRequestWithValidationErrors);
                response.status(400).json({ success: false, message: error.message, errorList: errorList } as RestResponseDto);
            } else {
                response.status(400).json({ success: false, message: error.message } as RestResponseDto);
            }
        } else {

            const status = error.httpCode ?? 500;
            console.log("error.name + message:", error.name, error.message);
            response.status(status).json({ success: false, message: error.name, errorList: [error.message] } as RestResponseDto);
        }
    }
}
