import { Router } from "express";
import { prisma } from "../config/prisma.js";
import { requireAuth } from "../middleware/auth.js";
import { academicsRouter } from "../modules/academics/academics.routes.js";
import { admissionsRouter } from "../modules/admissions/admissions.routes.js";
import { authRouter } from "../modules/auth/auth.routes.js";
import { communicationsRouter } from "../modules/communications/communications.routes.js";
import { financeRouter } from "../modules/finance/finance.routes.js";
import { reportsRouter } from "../modules/reports/reports.routes.js";
import { studentsRouter } from "../modules/students/students.routes.js";
export const apiRouter = Router();
apiRouter.get("/health", (_req, res) => res.json({ status: "ok", service: "manaaral-api" }));
apiRouter.use("/auth", authRouter);
apiRouter.use("/admissions", admissionsRouter);
apiRouter.use("/students", studentsRouter);
apiRouter.use("/academics", academicsRouter);
apiRouter.use("/finance", financeRouter);
apiRouter.use("/communications", communicationsRouter);
apiRouter.use("/reports", reportsRouter);
apiRouter.get("/dashboard", requireAuth, async (_req, res, next) => {
    try {
        const [students, applications, invoices, staff, auditLogs] = await Promise.all([
            prisma.student.count(),
            prisma.application.count(),
            prisma.invoice.aggregate({ _sum: { amount: true, balance: true } }),
            prisma.staff.count(),
            prisma.auditLog.findMany({ take: 8, orderBy: { createdAt: "desc" } })
        ]);
        res.json({
            metrics: {
                students,
                applications,
                revenue: invoices._sum.amount ?? 0,
                outstanding: invoices._sum.balance ?? 0,
                staff
            },
            auditLogs
        });
    }
    catch (error) {
        next(error);
    }
});
