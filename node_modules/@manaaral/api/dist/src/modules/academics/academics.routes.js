import { Router } from "express";
import { prisma } from "../../config/prisma.js";
import { requireAuth } from "../../middleware/auth.js";
export const academicsRouter = Router();
academicsRouter.get("/", requireAuth, async (_req, res, next) => {
    try {
        const [sessions, classes, subjects, quranProgress] = await Promise.all([
            prisma.academicSession.findMany({ include: { terms: true } }),
            prisma.classRoom.findMany({ include: { subjects: true } }),
            prisma.subject.findMany(),
            prisma.quranProgress.findMany({ take: 20, orderBy: { updatedAt: "desc" } })
        ]);
        res.json({ sessions, classes, subjects, quranProgress });
    }
    catch (error) {
        next(error);
    }
});
