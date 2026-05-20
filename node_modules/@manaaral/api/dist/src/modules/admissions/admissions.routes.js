import { Router } from "express";
import { nanoid } from "nanoid";
import { z } from "zod";
import { prisma } from "../../config/prisma.js";
import { requireAuth, requireRoles } from "../../middleware/auth.js";
import { queueNotification } from "../../services/notification.service.js";
export const admissionsRouter = Router();
admissionsRouter.get("/", requireAuth, async (req, res, next) => {
    try {
        const status = req.query.status?.toString();
        const applications = await prisma.application.findMany({
            where: status ? { status } : undefined,
            orderBy: { createdAt: "desc" },
            take: 50
        });
        res.json({ data: applications, pagination: { take: 50 } });
    }
    catch (error) {
        next(error);
    }
});
admissionsRouter.post("/", async (req, res, next) => {
    try {
        const body = z.object({
            studentName: z.string().min(2),
            arabicName: z.string().optional(),
            guardianName: z.string().min(2),
            guardianEmail: z.string().email(),
            guardianPhone: z.string().min(7),
            program: z.string().min(2),
            session: z.string().min(4)
        }).parse(req.body);
        const application = await prisma.application.create({
            data: {
                ...body,
                applicationNo: `MMI-${new Date().getFullYear()}-${nanoid(6).toUpperCase()}`,
                status: "SUBMITTED"
            }
        });
        await queueNotification({
            to: body.guardianEmail,
            subject: "Admission application received",
            message: `Your application ${application.applicationNo} has been submitted.`,
            channel: "email"
        });
        res.status(201).json(application);
    }
    catch (error) {
        next(error);
    }
});
admissionsRouter.patch("/:id/status", requireAuth, requireRoles("SUPER_ADMIN", "ADMIN", "ADMISSION_OFFICER"), async (req, res, next) => {
    try {
        const body = z.object({
            status: z.enum(["UNDER_REVIEW", "INTERVIEW_SCHEDULED", "EXAM_SCHEDULED", "WAITLISTED", "APPROVED", "REJECTED", "ONBOARDED"]),
            internalNote: z.string().optional()
        }).parse(req.body);
        const application = await prisma.application.update({
            where: { id: String(req.params.id) },
            data: { status: body.status, internalNote: body.internalNote }
        });
        res.json(application);
    }
    catch (error) {
        next(error);
    }
});
