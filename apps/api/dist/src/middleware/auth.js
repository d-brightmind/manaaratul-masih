import jwt from "jsonwebtoken";
import { env } from "../config/env.js";
import { AppError } from "./error.js";
export function requireAuth(req, _res, next) {
    const token = req.headers.authorization?.replace("Bearer ", "");
    if (!token)
        throw new AppError("Authentication required", 401, "AUTH_REQUIRED");
    try {
        req.user = jwt.verify(token, env.JWT_ACCESS_SECRET);
        next();
    }
    catch {
        throw new AppError("Invalid or expired token", 401, "INVALID_TOKEN");
    }
}
export function requireRoles(...roles) {
    return (req, _res, next) => {
        if (!req.user)
            throw new AppError("Authentication required", 401, "AUTH_REQUIRED");
        if (!roles.includes(req.user.role))
            throw new AppError("Insufficient permission", 403, "FORBIDDEN");
        next();
    };
}
