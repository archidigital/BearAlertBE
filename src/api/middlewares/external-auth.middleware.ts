import { ExpressMiddlewareInterface, UnauthorizedError } from "routing-controllers";
import { Request, Response, NextFunction } from "express";
import { verify } from "jsonwebtoken";
import { Service } from "typedi";
import { EXTERNAL_JWT_SECRET } from "../../application/config/environment";

@Service()
export class ExternalAuthMiddleware implements ExpressMiddlewareInterface {
    use(req: Request, res: Response, next: NextFunction): void {
        const AuthHeader = req.headers["authorization"];

        if (!AuthHeader) {
            next(new UnauthorizedError("You are not authorized to use this endpoint"));
            return;
        }

        try {
            verify(AuthHeader, EXTERNAL_JWT_SECRET);
            next();
        } catch (err) {
            next(new UnauthorizedError("You are not authorized to use this endpoint"));
        }
    }
}
