import bcrypt from "bcryptjs";
import jwt, { type SignOptions } from "jsonwebtoken";
import type { Role } from "@prisma/client";
import { env } from "../../config/env.js";
import { prisma } from "../../config/prisma.js";
import { AppError } from "../../middleware/error.js";

export async function login(email: string, password: string) {
  const user = await prisma.user.findUnique({ where: { email }, include: { profile: true } });
  if (!user || !(await bcrypt.compare(password, user.passwordHash))) {
    throw new AppError("Invalid email or password", 401, "INVALID_CREDENTIALS");
  }
  if (!user.isActive) throw new AppError("Account is disabled", 403, "ACCOUNT_DISABLED");

  const payload = { id: user.id, role: user.role as Role, campusId: user.campusId, tenantId: user.tenantId };
  const accessOptions: SignOptions = { expiresIn: env.JWT_ACCESS_EXPIRES_IN as SignOptions["expiresIn"] };
  const refreshOptions: SignOptions = { expiresIn: env.JWT_REFRESH_EXPIRES_IN as SignOptions["expiresIn"] };
  const accessToken = jwt.sign(payload, env.JWT_ACCESS_SECRET, accessOptions);
  const refreshToken = jwt.sign(payload, env.JWT_REFRESH_SECRET, refreshOptions);

  await prisma.loginHistory.create({
    data: { userId: user.id, ipAddress: "local", userAgent: "api" }
  });

  return {
    accessToken,
    refreshToken,
    user: {
      id: user.id,
      email: user.email,
      role: user.role,
      name: user.profile?.fullName ?? user.email
    }
  };
}
