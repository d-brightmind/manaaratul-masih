import { Router } from "express";
import { requireAuth, requireRoles } from "../../middleware/auth.js";
export const reportsRouter = Router();
reportsRouter.get("/", requireAuth, requireRoles("SUPER_ADMIN", "ADMIN", "ACCOUNTANT", "HR_MANAGER"), (_req, res) => {
    res.json({
        exports: ["PDF", "Excel", "CSV"],
        reports: [
            { name: "Attendance", status: "ready" },
            { name: "Finance", status: "ready" },
            { name: "Academic Performance", status: "ready" },
            { name: "Admission Trends", status: "ready" },
            { name: "Quran Memorization Progress", status: "ready" }
        ]
    });
});
