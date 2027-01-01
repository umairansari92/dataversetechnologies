import type { Db } from "mongodb";
import type { Inquiry } from "../../lib/inquiry";
import type { ProjectFields, inquiryStates, defaults } from "../../lib/cms";
type Stamped = { _id: string; createdAt: Date; updatedAt: Date };
export type Admin = Stamped & {
  name: string;
  email: string;
  passwordHash: string;
  role: string;
  active: boolean;
  revision: number;
  lastLoginAt?: Date;
  totp: string;
  counter: number;
  recovery: string[];
  passkey?: { id: string; key: string; counter: number };
};
export type Lead = Stamped &
  Omit<Inquiry, "website"> & {
    status: (typeof inquiryStates)[number];
    source: string;
    notes: { text: string; at: Date; actorId: string }[];
    revision: number;
  };
export type Project = Stamped &
  ProjectFields & {
    slug: string;
    publishedAt: Date | null;
    revision: number;
    images: { id: string; alt: string }[];
    deletedAt?: Date;
  };
export type Asset = Stamped & {
  projectId: string;
  publicId: string;
  ownerId: string;
  state: "uploading" | "staged" | "attached" | "remove" | "deleting";
  width: number;
  height: number;
  bytes: number;
  version: number;
  format: "webp";
  secureUrl: string;
  nextAttempt: Date;
  attempts: number;
};
export type Delivery = Stamped & {
  status: "pending" | "sending" | "sent" | "failed" | "disabled" | "uncertain";
  attempts: number;
  nextAttempt: Date;
  lastAttemptAt?: Date;
  firstAttemptAt?: Date;
  provider?: "gmail" | "resend";
  providerId?: string;
};
export type EventLog = {
  _id: string;
  actorId: string | null;
  action: string;
  resourceId: string;
  createdAt: Date;
};
export function collections(database: Db) {
  return {
    users: database.collection<Admin>("admin_users"),
    sessions: database.collection<
      Stamped & { actorId: string; revision: number; expiresAt: Date }
    >("sessions"),
    challenges: database.collection<{
      _id: string;
      value: string;
      expiresAt: Date;
      actorId: string | null;
    }>("challenges"),
    searches: database.collection<{
      _id: string;
      actorId: string;
      query: string;
      expiresAt: Date;
    }>("inbox_searches"),
    projects: database.collection<Project>("projects"),
    assets: database.collection<Asset>("media_assets"),
    leads: database.collection<Lead>("inquiries"),
    deliveries: database.collection<Delivery>("notifications"),
    events: database.collection<EventLog>("activity_logs"),
    settings: database.collection<Stamped & typeof defaults>("company_settings"),
    limits: database.collection<{ _id: string; count: number; expiresAt: Date }>(
      "rate_limits",
    ),
    duplicates: database.collection<{ _id: string; expiresAt: Date }>("deduplication"),
    migrations: database.collection<{ _id: string; createdAt: Date }>("migrations"),
  };
}
export type Tables = ReturnType<typeof collections>;
