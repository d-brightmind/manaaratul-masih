import { Router } from "express";
import { prisma } from "../../config/prisma.js";
import { requireAuth } from "../../middleware/auth.js";
export const communicationsRouter = Router();
communicationsRouter.get("/", requireAuth, async (_req, res, next) => {
    try {
        const [announcements, messages] = await Promise.all([
            prisma.announcement.findMany({ orderBy: { createdAt: "desc" }, take: 20 }),
            prisma.message.findMany({ orderBy: { createdAt: "desc" }, take: 20 })
        ]);
        res.json({ announcements, messages });
    }
    catch (error) {
        next(error);
    }
});
