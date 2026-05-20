import bcrypt from "bcryptjs";
import { PrismaClient, Role } from "@prisma/client";
const prisma = new PrismaClient();
async function main() {
    const passwordHash = await bcrypt.hash("Password123!", 12);
    const tenant = await prisma.tenant.upsert({
        where: { slug: "manaaral-masih" },
        update: {},
        create: { name: "Manaaral Masih Arabic Institute", slug: "manaaral-masih" }
    });
    const campus = await prisma.campus.create({
        data: {
            tenantId: tenant.id,
            name: "Main Campus",
            code: "MAIN",
            address: "Ilorin, Kwara State, Nigeria"
        }
    });
    const users = [
        [Role.SUPER_ADMIN, "superadmin@manaaral.edu.ng", "Aisha Bello"],
        [Role.ADMIN, "admin@manaaral.edu.ng", "Umar Abdullahi"],
        [Role.ADMISSION_OFFICER, "admissions@manaaral.edu.ng", "Maryam Sulaiman"],
        [Role.ACCOUNTANT, "accountant@manaaral.edu.ng", "Khalid Musa"],
        [Role.TEACHER, "teacher@manaaral.edu.ng", "Shaykh Yusuf Kareem"],
        [Role.PARENT, "parent@manaaral.edu.ng", "Fatimah Lawal"],
        [Role.STUDENT, "student@manaaral.edu.ng", "Zayd Lawal"],
        [Role.LIBRARIAN, "librarian@manaaral.edu.ng", "Hafsat Imam"],
        [Role.HOSTEL_MANAGER, "hostel@manaaral.edu.ng", "Ibrahim Garba"],
        [Role.HR_MANAGER, "hr@manaaral.edu.ng", "Safiyyah Danjuma"]
    ];
    const createdUsers = await Promise.all(users.map(([role, email, fullName]) => prisma.user.create({
        data: {
            tenantId: tenant.id,
            campusId: campus.id,
            email,
            passwordHash,
            role,
            profile: { create: { fullName, phone: "+2348000000000", nationality: "Nigerian" } }
        }
    })));
    const teacher = createdUsers.find((user) => user.role === Role.TEACHER);
    const parent = createdUsers.find((user) => user.role === Role.PARENT);
    const studentUser = createdUsers.find((user) => user.role === Role.STUDENT);
    if (teacher) {
        await prisma.staff.create({
            data: {
                userId: teacher.id,
                staffNo: "MMI-STF-001",
                department: "Quran and Arabic Studies",
                qualification: "Ijazah in Hafs, BA Arabic",
                salaryStructure: { basic: 180000, housing: 45000, transport: 25000 }
            }
        });
    }
    const classRoom = await prisma.classRoom.create({
        data: { campusId: campus.id, name: "Arabic Foundation", level: "Level 1", arm: "A" }
    });
    await prisma.subject.createMany({
        data: [
            { classRoomId: classRoom.id, name: "Quran Memorization", code: "QUR-101", category: "HIFZ" },
            { classRoomId: classRoom.id, name: "Tajweed", code: "TAJ-101", category: "ISLAMIC_STUDIES" },
            { classRoomId: classRoom.id, name: "Arabic Conversation", code: "ARB-101", category: "LANGUAGE" },
            { classRoomId: classRoom.id, name: "Hadith Studies", code: "HAD-101", category: "ISLAMIC_STUDIES" }
        ]
    });
    const student = await prisma.student.create({
        data: {
            userId: studentUser?.id,
            studentNo: "MMI-STU-0001",
            gender: "Male",
            bloodGroup: "O+",
            medicalInformation: "No known allergies",
            qrCode: "MMI-STU-0001-QR",
            classRoomId: classRoom.id
        }
    });
    const guardian = await prisma.guardian.create({
        data: {
            userId: parent?.id,
            fullName: "Fatimah Lawal",
            phone: "+2348012345678",
            email: "parent@manaaral.edu.ng",
            address: "GRA, Ilorin"
        }
    });
    await prisma.studentGuardian.create({ data: { studentId: student.id, guardianId: guardian.id, relation: "Mother" } });
    await prisma.academicSession.create({
        data: {
            name: "2026/2027",
            isActive: true,
            terms: {
                create: [
                    { name: "First Term", startsAt: new Date("2026-09-07"), endsAt: new Date("2026-12-18") },
                    { name: "Second Term", startsAt: new Date("2027-01-11"), endsAt: new Date("2027-04-09") }
                ]
            }
        }
    });
    await prisma.application.createMany({
        data: [
            {
                applicationNo: "MMI-2026-AD001",
                studentName: "Aminah Ibrahim",
                arabicName: "آمنة إبراهيم",
                guardianName: "Ibrahim Musa",
                guardianEmail: "ibrahim@example.com",
                guardianPhone: "+2348099988877",
                program: "Hifz Intensive",
                session: "2026/2027",
                status: "UNDER_REVIEW"
            },
            {
                applicationNo: "MMI-2026-AD002",
                studentName: "Bilal Sani",
                guardianName: "Sani Bello",
                guardianEmail: "sani@example.com",
                guardianPhone: "+2348088877766",
                program: "Arabic Foundation",
                session: "2026/2027",
                status: "INTERVIEW_SCHEDULED"
            }
        ]
    });
    const invoice = await prisma.invoice.create({
        data: {
            studentId: student.id,
            title: "First Term Tuition",
            amount: 250000,
            balance: 125000,
            status: "PARTIAL",
            dueDate: new Date("2026-10-01")
        }
    });
    await prisma.payment.create({
        data: { invoiceId: invoice.id, amount: 125000, provider: "Paystack", reference: "PSK-SEED-001" }
    });
    await prisma.quranProgress.create({
        data: {
            studentId: student.id,
            surah: "Al-Baqarah",
            ayahFrom: 1,
            ayahTo: 25,
            tajweedScore: 88,
            fluencyScore: 84,
            memorizationScore: 91,
            teacherRemark: "Strong recall, revise madd rules."
        }
    });
    await prisma.announcement.create({
        data: {
            title: "Ramadan Timetable Published",
            body: "Parents and students can now download the Ramadan study and iftar timetable.",
            audience: "ALL",
            channel: "email,sms,whatsapp"
        }
    });
    await prisma.auditLog.createMany({
        data: [
            { actor: "System", action: "Seeded sample data", module: "System" },
            { actor: "Admissions", action: "Reviewed application MMI-2026-AD001", module: "Admissions" },
            { actor: "Teacher", action: "Updated Hifz progress", module: "Academics" }
        ]
    });
}
main()
    .then(async () => prisma.$disconnect())
    .catch(async (error) => {
    console.error(error);
    await prisma.$disconnect();
    process.exit(1);
});
