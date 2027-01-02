import { randomBytes } from "node:crypto";
import { hashPassword, verifyPassword } from "./crypto";
import { DEMO_PASSWORD } from "./demo-accounts";
import type { SessionRole } from "./session";

export interface DemoUserRecord {
  id: string;
  name: string;
  email: string;
  city?: string;
  role: SessionRole;
  isVerified: boolean;
  passwordHash: string;
}

const DEMO_USERS: DemoUserRecord[] = [
  {
    id: "demo-buyer-1",
    name: "Rohan K.",
    email: "rohan.buyer@demo.reservyn.in",
    city: "Delhi",
    role: "BUYER",
    isVerified: true,
    passwordHash: hashPassword(DEMO_PASSWORD, "demo_salt_buyer_1"),
  },
  {
    id: "demo-seller-1",
    name: "Aarav Studio Collectibles",
    email: "aarav.seller@demo.reservyn.in",
    city: "Mumbai",
    role: "SELLER",
    isVerified: true,
    passwordHash: hashPassword(DEMO_PASSWORD, "demo_salt_seller_1"),
  },
  {
    id: "demo-admin-1",
    name: "Reservyn Moderator",
    email: "admin@demo.reservyn.in",
    city: "Bengaluru",
    role: "ADMIN",
    isVerified: true,
    passwordHash: hashPassword(DEMO_PASSWORD, "demo_salt_admin_1"),
  },
];

const globalForUsers = globalThis as unknown as {
  registeredUsers?: Map<string, DemoUserRecord>;
};

function getRegisteredStore(): Map<string, DemoUserRecord> {
  if (!globalForUsers.registeredUsers) {
    globalForUsers.registeredUsers = new Map<string, DemoUserRecord>();
  }
  return globalForUsers.registeredUsers;
}

export function clearRegisteredUsers(): void {
  getRegisteredStore().clear();
}

export interface RegisterInput {
  name: string;
  email: string;
  password: string;
  city?: string;
  role?: "BUYER" | "SELLER";
}

export type RegisterResult =
  | { ok: true; user: Omit<DemoUserRecord, "passwordHash"> }
  | { ok: false; status: 400 | 409; error: string };

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function registerUser(input: RegisterInput): RegisterResult {
  const name = input.name.trim();
  const email = input.email.trim().toLowerCase();
  const password = input.password;
  const city = input.city?.trim() || undefined;

  if (name.length < 2 || name.length > 60) {
    return { ok: false, status: 400, error: "Name must be between 2 and 60 characters." };
  }
  if (!EMAIL_REGEX.test(email)) {
    return { ok: false, status: 400, error: "Please enter a valid email address." };
  }
  if (password.length < 8 || !/[A-Za-z]/.test(password) || !/\d/.test(password)) {
    return {
      ok: false,
      status: 400,
      error: "Password must be at least 8 characters and include a letter and a number.",
    };
  }

  // Prevent privilege escalation: self-registration is strictly BUYER or SELLER.
  const role: "BUYER" | "SELLER" = input.role === "SELLER" ? "SELLER" : "BUYER";

  const store = getRegisteredStore();
  const existsInDemo = DEMO_USERS.some((u) => u.email === email);
  if (existsInDemo || store.has(email)) {
    return { ok: false, status: 409, error: "An account with this email already exists." };
  }

  const record: DemoUserRecord = {
    id: `usr_${randomBytes(8).toString("hex")}`,
    name,
    email,
    city,
    role,
    isVerified: true,
    passwordHash: hashPassword(password),
  };

  store.set(email, record);

  return {
    ok: true,
    user: {
      id: record.id,
      name: record.name,
      email: record.email,
      city: record.city,
      role: record.role,
      isVerified: record.isVerified,
    },
  };
}

export function authenticateDemoUser(
  email: string,
  password: string
): Omit<DemoUserRecord, "passwordHash"> | null {
  const normalizedEmail = email.trim().toLowerCase();
  const user =
    DEMO_USERS.find((u) => u.email === normalizedEmail) ??
    getRegisteredStore().get(normalizedEmail);
  if (!user) return null;
  if (!verifyPassword(password, user.passwordHash)) return null;

  return {
    id: user.id,
    name: user.name,
    email: user.email,
    city: user.city,
    role: user.role,
    isVerified: user.isVerified,
  };
}
