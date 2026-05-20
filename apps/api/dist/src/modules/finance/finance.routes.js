import { Router } from "express";
import { prisma } from "../../config/prisma.js";
import { requireAuth, requireRoles } from "../../middleware/auth.js";
export const financeRouter = Router();
financeRouter.get("/", requireAuth, requireRoles("SUPER_ADMIN", "ADMIN", "ACCOUNTANT", "PARENT", "STUDENT"), async (_req, res, next) => {
    try {
        const [invoices, payments, expenses] = await Promise.all([
            prisma.invoice.findMany({ include: { student: true }, take: 50, orderBy: { createdAt: "desc" } }),
            prisma.payment.findMany({ take: 50, orderBy: { createdAt: "desc" } }),
            prisma.expense.findMany({ take: 50, orderBy: { createdAt: "desc" } })
        ]);
        res.json({ invoices, payments, expenses });
    }
    catch (error) {
        next(error);
    }
});
