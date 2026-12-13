/**
 * Platform owner — keep in sync with NovaOS `src/lib/platform-admin.ts`.
 */
export const PLATFORM_OWNER_EMAIL = "archer0965@gmail.com" as const;

export const PLATFORM_OWNER_EMAILS = [PLATFORM_OWNER_EMAIL] as const;

export function isPlatformAdminEmail(
  email: string | null | undefined,
): boolean {
  const e = (email || "").trim().toLowerCase();
  if (!e) return false;
  return (PLATFORM_OWNER_EMAILS as readonly string[]).includes(e);
}

/** Far-future subscription end for platform admins (ISO). */
export const PLATFORM_ADMIN_SUBSCRIPTION_ENDS_AT =
  "2099-12-31T23:59:59.000Z";
