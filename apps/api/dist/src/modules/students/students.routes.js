import { Router } from "express";
import { prisma } from "../../config/prisma.js";
import { requireAuth, requireRoles } from "../../middleware/auth.js";
export const studentsRouter = Router();
studentsRouter.get("/", requireAuth, async (_req, res, next) => {
    try {
        const students = await prisma.student.findMany({
            include: { user: { include: { profile: true } }, guardianLinks: { include: { guardian: true } } },
            orderBy: { createdAt: "desc" },
            take: 50
        });
        res.json({ data: students, pagination: { take: 50 } });
    }
    catch (error) {
        next(error);
    }
});
studentsRouter.post("/", requireAuth, requireRoles("SUPER_ADMIN", "ADMIN"), async (req, res, next) => {
    try {
        const student = await prisma.student.create({ data: req.body });
        res.status(201).json(student);
    }
    catch (error) {
        next(error);
    }
});
