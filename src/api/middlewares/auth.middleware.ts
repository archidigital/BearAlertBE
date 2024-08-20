import { ExpressMiddlewareInterface, UnauthorizedError } from "routing-controllers";
import { Request, Response, NextFunction } from "express";
import { JwtPayload, verify } from "jsonwebtoken";
import { Service } from "typedi";
import { JWT_SECRET } from "../../application/config/environment";

@Service()
export class AuthMiddleware implements ExpressMiddlewareInterface {
    use(req: Request, res: Response, next: NextFunction): void {
        const AuthHeader = req.headers["authorization"];
        if (!AuthHeader) {
            next(new UnauthorizedError("You are not authorized to use this endpoint"));
            return;
        }
        
        try {
            const payload = verify(AuthHeader, JWT_SECRET) as JwtPayload & {
                userUid: string;
            };

            req.userUid = payload.userUid;

            next();
        } catch (err) {
            next(new UnauthorizedError("You are not authorized to use this endpoint"));
        }
    }
}
