export const openApiDocument = {
    openapi: "3.0.3",
    info: {
        title: "Manaaral Masih Institute Management API",
        version: "0.1.0",
        description: "REST API for admissions, academics, finance, communication, documents, and analytics."
    },
    servers: [{ url: "http://localhost:4000/api" }],
    security: [{ bearerAuth: [] }],
    components: {
        securitySchemes: {
            bearerAuth: { type: "http", scheme: "bearer", bearerFormat: "JWT" }
        }
    },
    paths: {
        "/health": { get: { summary: "Health check", responses: { "200": { description: "OK" } } } },
        "/auth/login": { post: { summary: "Login and receive JWT tokens", responses: { "200": { description: "Authenticated" } } } },
        "/dashboard": { get: { summary: "Role-aware dashboard analytics", responses: { "200": { description: "Dashboard payload" } } } },
        "/admissions": { get: { summary: "List admission applications" }, post: { summary: "Create application" } },
        "/students": { get: { summary: "List students" }, post: { summary: "Create student profile" } },
        "/academics": { get: { summary: "Academic sessions, classes, subjects, exams, and Quran progress" } },
        "/finance": { get: { summary: "Invoices, payments, scholarships, expenses, and balances" } },
        "/communications": { get: { summary: "Messages, broadcasts, alerts, and notification logs" } },
        "/reports": { get: { summary: "Exportable reporting and analytics summaries" } }
    }
};
