import { hashPassword, verifyPassword } from "./crypto";
import { DEMO_PASSWORD } from "./demo-accounts";
import type { SessionRole } from "./session";

export interface DemoUserRecord {
  id: string;
  name: string;
  email: string;
  role: SessionRole;
  isVerified: boolean;
  passwordHash: string;
}

const DEMO_USERS: DemoUserRecord[] = [
  {
    id: "demo-buyer-1",
    name: "Rohan K.",
    email: "rohan.buyer@demo.reservyn.in",
    role: "BUYER",
    isVerified: true,
    passwordHash: hashPassword(DEMO_PASSWORD, "demo_salt_buyer_1"),
  },
  {
    id: "demo-seller-1",
    name: "Aarav Studio Collectibles",
    email: "aarav.seller@demo.reservyn.in",
    role: "SELLER",
    isVerified: true,
    passwordHash: hashPassword(DEMO_PASSWORD, "demo_salt_seller_1"),
  },
  {
    id: "demo-admin-1",
    name: "Reservyn Moderator",
    email: "admin@demo.reservyn.in",
    role: "ADMIN",
    isVerified: true,
    passwordHash: hashPassword(DEMO_PASSWORD, "demo_salt_admin_1"),
  },
];

export function authenticateDemoUser(
  email: string,
  password: string
): Omit<DemoUserRecord, "passwordHash"> | null {
  const normalizedEmail = email.trim().toLowerCase();
  const user = DEMO_USERS.find((u) => u.email === normalizedEmail);
  if (!user) return null;
  if (!verifyPassword(password, user.passwordHash)) return null;

  return {
    id: user.id,
    name: user.name,
    email: user.email,
    role: user.role,
    isVerified: user.isVerified,
  };
}
