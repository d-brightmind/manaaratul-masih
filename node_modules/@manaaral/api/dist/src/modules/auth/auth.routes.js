import { Router } from "express";
import { z } from "zod";
import { login } from "./auth.service.js";
export const authRouter = Router();
authRouter.post("/login", async (req, res, next) => {
    try {
        const body = z.object({ email: z.string().email(), password: z.string().min(8) }).parse(req.body);
        res.json(await login(body.email, body.password));
    }
    catch (error) {
        next(error);
    }
});
