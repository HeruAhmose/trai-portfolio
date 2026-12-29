import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { MySqlDialect } from "drizzle-orm/mysql-core";
import type { SQL } from "drizzle-orm";
import type { TrpcContext } from "./_core/context";

const fixtures = vi.hoisted(() => ({
  records: new Map<number, number>(),
  readInquiries: vi.fn(),
  updateInquiry: vi.fn(),
  deleteWhere: vi.fn(),
}));

// The entire database transport is fake. No credentials, sockets, or real
// records are needed; the real DB helper still constructs its Drizzle filter.
vi.mock("drizzle-orm/mysql2", () => ({
  drizzle: vi.fn(() => ({
    delete: () => ({ where: fixtures.deleteWhere }),
  })),
}));
vi.mock("./db", async importOriginal => ({
  ...(await importOriginal<typeof import("./db")>()),
  getInquiries: fixtures.readInquiries,
  updateInquiryStatus: fixtures.updateInquiry,
}));

import { appRouter } from "./routers";

function caller(id: number | null, role: "user" | "admin" = "user") {
  const user: TrpcContext["user"] = id === null ? null : {
    id,
    openId: "synthetic-" + id,
    email: "synthetic@example.invalid",
    name: "Synthetic Fixture",
    loginMethod: "oauth",
    role,
    createdAt: new Date(0),
    updatedAt: new Date(0),
    lastSignedIn: new Date(0),
  };
  return appRouter.createCaller({
    user, req: {} as TrpcContext["req"], res: {} as TrpcContext["res"],
  });
}

describe("portfolio protected server records", () => {
  beforeEach(() => {
    vi.stubEnv("DATABASE_URL", "synthetic-fixture-not-a-real-database");
    fixtures.records.clear();
    fixtures.records.set(10, 1);
    fixtures.records.set(20, 2);
    fixtures.readInquiries.mockReset().mockResolvedValue([{ id: 101, status: "new" }]);
    fixtures.updateInquiry.mockReset().mockResolvedValue(undefined);
    fixtures.deleteWhere.mockReset().mockImplementation((condition: SQL) => {
      const query = new MySqlDialect().sqlToQuery(condition);
      // Require both columns in one SQL WHERE expression, using the real
      // Drizzle expression serializer. A predicate missing owner scope fails.
      expect(query.sql).toMatch(/\bid\b/i);
      expect(query.sql).toMatch(/\buserId\b/i);
      expect(query.sql).toMatch(/\band\b/i);
      expect(query.params).toHaveLength(2);
      const [presetId, ownerId] = query.params as number[];
      const matched = fixtures.records.get(presetId) === ownerId;
      if (matched) fixtures.records.delete(presetId);
      return [{ affectedRows: matched ? 1 : 0 }, []];
    });
  });
  afterEach(() => vi.unstubAllEnvs());

  it.each([null, 2])("does not read or modify inquiries for non-admin %s", async id => {
    const c = caller(id);
    await expect(c.portfolio.getInquiries()).rejects.toMatchObject({ code: "FORBIDDEN" });
    await expect(c.portfolio.updateInquiryStatus({ inquiryId: 101, status: "read" }))
      .rejects.toMatchObject({ code: "FORBIDDEN" });
    expect(fixtures.readInquiries).not.toHaveBeenCalled();
    expect(fixtures.updateInquiry).not.toHaveBeenCalled();
  });

  it("allows only the authenticated admin through to the synthetic inquiry store", async () => {
    const c = caller(9, "admin");
    await expect(c.portfolio.getInquiries()).resolves.toMatchObject({ success: true, count: 1 });
    await expect(c.portfolio.updateInquiryStatus({ inquiryId: 101, status: "read" }))
      .resolves.toEqual({ success: true });
    expect(fixtures.readInquiries).toHaveBeenCalledExactlyOnceWith(100);
    expect(fixtures.updateInquiry).toHaveBeenCalledExactlyOnceWith(101, "read");
  });

  it("rejects anonymous preset deletion before any database action", async () => {
    await expect(caller(null).theme.deletePreset(10)).rejects.toMatchObject({ code: "UNAUTHORIZED" });
    expect(fixtures.deleteWhere).not.toHaveBeenCalled();
    expect(fixtures.records.size).toBe(2);
  });

  it("atomically denies another account and an absent ID with the same outcome", async () => {
    const c = caller(2);
    await expect(c.theme.deletePreset(10)).rejects.toMatchObject({ code: "NOT_FOUND" });
    await expect(c.theme.deletePreset(999)).rejects.toMatchObject({ code: "NOT_FOUND" });
    expect(fixtures.deleteWhere).toHaveBeenCalledTimes(2);
    expect(fixtures.records.get(10)).toBe(1);
    expect(fixtures.records.get(20)).toBe(2);
  });

  it("allows the authenticated owner to delete only their own synthetic record", async () => {
    await expect(caller(1).theme.deletePreset(10)).resolves.toEqual({ success: true });
    expect(fixtures.deleteWhere).toHaveBeenCalledTimes(1);
    expect(fixtures.records.has(10)).toBe(false);
    expect(fixtures.records.get(20)).toBe(2);
  });

  it.each([0, -1, 1.5])("rejects invalid preset identity %s before any database action", async id => {
    await expect(caller(1).theme.deletePreset(id)).rejects.toMatchObject({ code: "BAD_REQUEST" });
    expect(fixtures.deleteWhere).not.toHaveBeenCalled();
  });
});
