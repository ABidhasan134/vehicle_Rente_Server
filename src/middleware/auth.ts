import { NextFunction, Request, Response } from "express"
import jwt, { JwtPayload } from 'jsonwebtoken'
import config from "../config";

const auth = (...roles:string[]) => {
    return (req: Request, res: Response, next: NextFunction) => {
        try {
            const authorizationHeader = req.headers.authorization;

            if (!authorizationHeader) {
                return res.status(401).json({ message: "No token provided" });
            }

            const parts = authorizationHeader.split(" ");
            if (parts.length !== 2 || parts[0] !== "Bearer") {
                return res.status(401).json({ message: "Invalid token format" });
            }

            const token = parts[1];
            const decoded=jwt.verify(token as string,config.seceret_token as string) as JwtPayload;
            // console.log("Token from auth middleware:", token);
            req.user=decoded
            if (roles.length && !roles.includes(decoded.role as string)) {
            return res.status(403).json({ message: "Unauthorized role" });
      }
            // console.log("decoded data",decoded)
            next();

        } catch (error: any) {
            return res.status(500).json({ message: error.message });
        }
    };
};

export default auth;