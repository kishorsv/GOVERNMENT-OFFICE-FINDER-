import { promises as fs } from "fs";
import path from "path";
import type { AuditLog, Office, Report, UserRecord } from "@/data/types";
import { runtimeState, type VerificationOverride } from "./runtime-cache";

/**
 * Lightweight runtime store (JSON file) used for the demo's dynamic data:
 * users, reports and audit logs. In production this maps to PostgreSQL tables
 * (see schema.sql). The file is gitignored so demo data stays local.
 */
const STORE_DIR = path.join(process.cwd(), "data", "store");
const STORE_FILE = path.join(STORE_DIR, "db.json");

interface StoreShape {
  users: UserRecord[];
  reports: Report[];
  auditLogs: AuditLog[];
  customOffices: Office[];
  archivedOffices: string[];
  verificationOverrides: Record<string, { status: Office["verification"]["status"]; lastVerified: string; sourceId?: string }>;
  searchLogs: { q: string; zero: boolean; at: string }[];
}

let cache: StoreShape | null = null;

async function readStore(): Promise<StoreShape> {
  if (cache) return cache;
  try {
    const raw = await fs.readFile(STORE_FILE, "utf-8");
    cache = JSON.parse(raw) as StoreShape;
  } catch {
    cache = { users: [], reports: [], auditLogs: [], customOffices: [], archivedOffices: [], verificationOverrides: {}, searchLogs: [] };
  }
  syncRuntimeState(cache);
  return cache;
}

function syncRuntimeState(store: StoreShape) {
  runtimeState.customOffices = store.customOffices;
  runtimeState.archivedOffices = store.archivedOffices;
  runtimeState.verificationOverrides = store.verificationOverrides;
}

async function writeStore(store: StoreShape) {
  cache = store;
  try {
    await fs.mkdir(STORE_DIR, { recursive: true });
    await fs.writeFile(STORE_FILE, JSON.stringify(store, null, 2), "utf-8");
  } catch (err) {
    // Keep working in-memory if the file system is unavailable (e.g. read-only env).
    console.error("[store] persistence unavailable, keeping in-memory", err);
  }
}

export function uid(prefix: string): string {
  return `${prefix}_${Date.now().toString(36)}${Math.random().toString(36).slice(2, 8)}`;
}

// ── Users ───────────────────────────────────────────────────────────
export async function findUserByEmail(email: string): Promise<UserRecord | undefined> {
  const s = await readStore();
  return s.users.find((u) => u.email.toLowerCase() === email.toLowerCase());
}

export async function findUserById(id: string): Promise<UserRecord | undefined> {
  const s = await readStore();
  return s.users.find((u) => u.id === id);
}

export async function createUser(user: UserRecord): Promise<UserRecord> {
  const s = await readStore();
  s.users.push(user);
  await writeStore(s);
  return user;
}

export async function updateUser(id: string, patch: Partial<UserRecord>): Promise<UserRecord | undefined> {
  const s = await readStore();
  const idx = s.users.findIndex((u) => u.id === id);
  if (idx === -1) return undefined;
  s.users[idx] = { ...s.users[idx], ...patch };
  await writeStore(s);
  return s.users[idx];
}

// ── Reports ─────────────────────────────────────────────────────────
export async function listReports(status?: string): Promise<Report[]> {
  const s = await readStore();
  const list = [...s.reports].sort((a, b) => b.createdAt.localeCompare(a.createdAt));
  return status ? list.filter((r) => r.status === status) : list;
}

export async function addReport(report: Report): Promise<Report> {
  const s = await readStore();
  s.reports.push(report);
  await writeStore(s);
  return report;
}

export async function updateReportStatus(id: string, status: Report["status"]): Promise<Report | undefined> {
  const s = await readStore();
  const idx = s.reports.findIndex((r) => r.id === id);
  if (idx === -1) return undefined;
  s.reports[idx] = { ...s.reports[idx], status };
  await writeStore(s);
  return s.reports[idx];
}

// ── Audit logs ──────────────────────────────────────────────────────
export async function addAudit(log: AuditLog): Promise<void> {
  const s = await readStore();
  s.auditLogs.unshift(log);
  s.auditLogs = s.auditLogs.slice(0, 500);
  await writeStore(s);
}

export async function listAuditLogs(): Promise<AuditLog[]> {
  const s = await readStore();
  return [...s.auditLogs].sort((a, b) => b.createdAt.localeCompare(a.createdAt));
}

export async function stats() {
  const s = await readStore();
  return {
    users: s.users.length,
    reports: s.reports.length,
    openReports: s.reports.filter((r) => r.status === "open").length,
    auditLogs: s.auditLogs.length,
    customOffices: s.customOffices.length,
    archivedOffices: s.archivedOffices.length,
    searches: s.searchLogs.length,
    zeroResultSearches: s.searchLogs.filter((l) => l.zero).length
  };
}

/** Sync view of the runtime cache (may be empty before the first async read). */
export function runtimeCache(): { customOffices: Office[]; archivedOffices: string[]; verificationOverrides: Record<string, VerificationOverride> } {
  return runtimeState;
}

export async function addOfficeToStore(office: Office): Promise<Office> {
  const s = await readStore();
  s.customOffices.unshift(office);
  await writeStore(s);
  syncRuntimeState(s);
  return office;
}

export async function archiveOffice(id: string, archived: boolean): Promise<void> {
  const s = await readStore();
  s.archivedOffices = archived
    ? Array.from(new Set([...s.archivedOffices, id]))
    : s.archivedOffices.filter((x) => x !== id);
  await writeStore(s);
  syncRuntimeState(s);
}

export async function setVerificationOverride(
  id: string,
  status: Office["verification"]["status"],
  lastVerified: string,
  sourceId?: string
): Promise<void> {
  const s = await readStore();
  s.verificationOverrides[id] = { status, lastVerified, sourceId };
  await writeStore(s);
  syncRuntimeState(s);
}

export async function logSearch(q: string, zero: boolean): Promise<void> {
  const s = await readStore();
  s.searchLogs.push({ q: q.slice(0, 120), zero, at: new Date().toISOString() });
  if (s.searchLogs.length > 2000) s.searchLogs = s.searchLogs.slice(-2000);
  await writeStore(s);
}
