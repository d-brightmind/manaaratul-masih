import { ZodError } from "zod";
export class AppError extends Error {
    statusCode;
    code;
    constructor(message, statusCode = 500, code = "APP_ERROR") {
        super(message);
        this.statusCode = statusCode;
        this.code = code;
    }
}
export const notFound = (req, _res, next) => {
    next(new AppError(`Route not found: ${req.method} ${req.originalUrl}`, 404, "NOT_FOUND"));
};
export const errorHandler = (err, _req, res, _next) => {
    if (err instanceof ZodError) {
        return res.status(422).json({
            error: "Validation failed",
            code: "VALIDATION_ERROR",
            details: err.flatten()
        });
    }
    const statusCode = err instanceof AppError ? err.statusCode : 500;
    return res.status(statusCode).json({
        error: err.message ?? "Internal server error",
        code: err.code ?? "INTERNAL_SERVER_ERROR"
    });
};
